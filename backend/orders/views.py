from rest_framework import generics, permissions, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Cart, CartItem, Order
from .serializers import CartSerializer, CartItemSerializer, OrderSerializer, OrderCreateSerializer
from products.models import Product
from .tasks import send_order_confirmation_email
from django.conf import settings
import stripe

class CartView(generics.RetrieveAPIView):
    serializer_class = CartSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        cart, created = Cart.objects.get_or_create(user=self.request.user)
        return cart

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def add_to_cart(request):
    product_id = request.data.get('product_id')
    quantity = request.data.get('quantity', 1)
    
    try:
        product = Product.objects.get(id=product_id, is_active=True)
    except Product.DoesNotExist:
        return Response({'error': 'Product not found'}, status=status.HTTP_404_NOT_FOUND)
    
    if quantity > product.stock_quantity:
        return Response({'error': 'Insufficient stock'}, status=status.HTTP_400_BAD_REQUEST)
    
    cart, created = Cart.objects.get_or_create(user=request.user)
    cart_item, created = CartItem.objects.get_or_create(
        cart=cart,
        product=product,
        defaults={'quantity': quantity}
    )
    
    if not created:
        cart_item.quantity += quantity
        if cart_item.quantity > product.stock_quantity:
            return Response({'error': 'Insufficient stock'}, status=status.HTTP_400_BAD_REQUEST)
        cart_item.save()
    
    serializer = CartSerializer(cart)
    return Response(serializer.data)

@api_view(['PUT'])
@permission_classes([permissions.IsAuthenticated])
def update_cart_item(request, item_id):
    quantity = request.data.get('quantity', 1)
    
    try:
        cart_item = CartItem.objects.get(id=item_id, cart__user=request.user)
    except CartItem.DoesNotExist:
        return Response({'error': 'Cart item not found'}, status=status.HTTP_404_NOT_FOUND)
    
    if quantity <= 0:
        cart_item.delete()
    else:
        if quantity > cart_item.product.stock_quantity:
            return Response({'error': 'Insufficient stock'}, status=status.HTTP_400_BAD_REQUEST)
        cart_item.quantity = quantity
        cart_item.save()
    
    serializer = CartSerializer(cart_item.cart)
    return Response(serializer.data)

@api_view(['DELETE'])
@permission_classes([permissions.IsAuthenticated])
def remove_from_cart(request, item_id):
    try:
        cart_item = CartItem.objects.get(id=item_id, cart__user=request.user)
        cart_item.delete()
        serializer = CartSerializer(cart_item.cart)
        return Response(serializer.data)
    except CartItem.DoesNotExist:
        return Response({'error': 'Cart item not found'}, status=status.HTTP_404_NOT_FOUND)

class OrderListCreateView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return OrderCreateSerializer
        return OrderSerializer
    
    def get_queryset(self):
        if self.request.user.is_admin_user:
            return Order.objects.all()
        return Order.objects.filter(user=self.request.user)
    
    # def create(self, request, *args, **kwargs):
    #         serializer = self.get_serializer(data=request.data)
    #         serializer.is_valid(raise_exception=True)
    #         order = serializer.save()

    #         # Stripe integration
    #         stripe.api_key = settings.STRIPE_SECRET_KEY
    #         stripe_intent_id = None
    #         if order.payment_method == 'stripe':
    #             intent = stripe.PaymentIntent.create(
    #                 amount=int(order.total_amount * 100),  # Stripe expects amount in cents
    #                 currency='usd',
    #                 metadata={'order_id': order.id, 'user_id': order.user.id},
    #             )
    #             order.stripe_payment_intent_id = intent['id']
    #             order.save()
    #             stripe_intent_id = intent['id']

    #         send_order_confirmation_email.delay(order.id)

    #         return Response({
    #             'id': order.id,
    #             'stripe_payment_intent_id': stripe_intent_id,
    #             'status': order.status,
    #             'total_amount': str(order.total_amount),
    #         }, status=status.HTTP_201_CREATED)
    
    def perform_create(self, serializer):
        order = serializer.save()
        # Send confirmation email asynchronously
        send_order_confirmation_email.delay(order.id)

class OrderDetailView(generics.RetrieveUpdateAPIView):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        if self.request.user.is_admin_user:
            return Order.objects.all()
        return Order.objects.filter(user=self.request.user)