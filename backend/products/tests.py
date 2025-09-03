from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APITestCase
from rest_framework import status
from accounts.models import User
from .models import Product, Category

class ProductModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        self.category = Category.objects.create(name='Electronics')
    
    def test_create_product(self):
        product = Product.objects.create(
            name='Test Product',
            description='Test Description',
            price=99.99,
            category=self.category,
            created_by=self.user,
            stock_quantity=10
        )
        self.assertEqual(product.name, 'Test Product')
        self.assertTrue(product.is_in_stock)

class ProductAPITest(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        self.category = Category.objects.create(name='Electronics')
    
    def test_product_list(self):
        url = reverse('product-list')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)