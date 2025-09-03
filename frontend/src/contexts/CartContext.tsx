import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { api } from '../services/api'
import { useAuth } from './AuthContext'
import toast from 'react-hot-toast'

interface CartItem {
  id: number
  product: {
    id: number
    name: string
    price: string
    image: string
    stock_quantity: number
  }
  quantity: number
  subtotal: string
}

interface Cart {
  id: number
  items: CartItem[]
  total_amount: string
  total_items: number
}

interface CartContextType {
  cart: Cart | null
  addToCart: (productId: number, quantity?: number) => Promise<void>
  updateCartItem: (itemId: number, quantity: number) => Promise<void>
  removeFromCart: (itemId: number) => Promise<void>
  refreshCart: () => Promise<void>
  loading: boolean
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const useCart = () => {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

interface CartProviderProps {
  children: ReactNode
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cart, setCart] = useState<Cart | null>(null)
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      refreshCart()
    } else {
      setCart(null)
    }
  }, [user])

  const refreshCart = async () => {
    if (!user) return
    
    try {
      setLoading(true)
      const response = await api.get('/orders/cart/')
      setCart(response.data)
    } catch (error) {
      console.error('Failed to fetch cart:', error)
    } finally {
      setLoading(false)
    }
  }

  const addToCart = async (productId: number, quantity: number = 1) => {
    try {
      setLoading(true)
      const response = await api.post('/orders/cart/add/', {
        product_id: productId,
        quantity
      })
      setCart(response.data)
      toast.success('Added to cart!')
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to add to cart')
      throw error
    } finally {
      setLoading(false)
    }
  }

  const updateCartItem = async (itemId: number, quantity: number) => {
    try {
      setLoading(true)
      const response = await api.put(`/orders/cart/update/${itemId}/`, { quantity })
      setCart(response.data)
      toast.success('Cart updated!')
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to update cart')
      throw error
    } finally {
      setLoading(false)
    }
  }

  const removeFromCart = async (itemId: number) => {
    try {
      setLoading(true)
      const response = await api.delete(`/orders/cart/remove/${itemId}/`)
      setCart(response.data)
      toast.success('Removed from cart!')
    } catch (error: any) {
      toast.error('Failed to remove from cart')
      throw error
    } finally {
      setLoading(false)
    }
  }

  const value = {
    cart,
    addToCart,
    updateCartItem,
    removeFromCart,
    refreshCart,
    loading
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}