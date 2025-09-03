import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CheckCircle, Package, Calendar, MapPin } from 'lucide-react'
import { api } from '../services/api'

interface Order {
  id: number
  status: string
  total_amount: string
  shipping_address: string
  payment_method: string
  created_at: string
  items: Array<{
    id: number
    product_name: string
    product_image: string
    quantity: number
    price: string
    subtotal: string
  }>
}

const OrderConfirmation: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>()
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOrder()
  }, [orderId])

  const fetchOrder = async () => {
    try {
      setLoading(true)
      const response = await api.get(`/orders/orders/${orderId}/`)
      setOrder(response.data)
    } catch (error) {
      console.error('Failed to fetch order:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="loading-spinner"></div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Order not found</p>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      {/* Success Header */}
      <div className="text-center mb-8">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
        <p className="text-gray-600">Thank you for your purchase. Your order has been placed successfully.</p>
      </div>

      {/* Order Details */}
      <div className="card p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="text-lg font-semibold mb-2 flex items-center space-x-2">
              <Package className="w-5 h-5 text-primary-600" />
              <span>Order Details</span>
            </h3>
            <p className="text-gray-600">Order #: {order.id}</p>
            <p className="text-gray-600">Status: <span className="capitalize font-medium">{order.status}</span></p>
            <p className="text-gray-600">Payment: <span className="capitalize">{order.payment_method}</span></p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-2 flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-primary-600" />
              <span>Order Date</span>
            </h3>
            <p className="text-gray-600">
              {new Date(order.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2 flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-primary-600" />
            <span>Shipping Address</span>
          </h3>
          <p className="text-gray-600 whitespace-pre-line">{order.shipping_address}</p>
        </div>
      </div>

      {/* Order Items */}
      <div className="card p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Order Items</h3>
        <div className="space-y-4">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center justify-between border-b border-gray-100 pb-4 last:border-b-0">
              <div className="flex items-center space-x-4">
                <img
                  src={item.product_image || '/placeholder-product.jpg'}
                  alt={item.product_name}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div>
                  <h4 className="font-medium">{item.product_name}</h4>
                  <p className="text-gray-600">Qty: {item.quantity}</p>
                  <p className="text-primary-600 font-medium">${item.price} each</p>
                </div>
              </div>
              <span className="font-bold">${item.subtotal}</span>
            </div>
          ))}
        </div>
        
        <div className="border-t pt-4 mt-4">
          <div className="flex justify-between text-xl font-bold">
            <span>Total</span>
            <span className="text-primary-600">${order.total_amount}</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/orders" className="btn-primary text-center">
          View All Orders
        </Link>
        <Link to="/" className="btn-secondary text-center">
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}

export default OrderConfirmation