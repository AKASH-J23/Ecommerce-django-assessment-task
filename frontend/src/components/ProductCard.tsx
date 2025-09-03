import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Package } from 'lucide-react'
import { useCart } from '../contexts/CartContext'
import { useAuth } from '../contexts/AuthContext'
import toast from 'react-hot-toast'

interface Product {
  id: number
  name: string
  price: string
  image: string
  category_name: string
  is_in_stock: boolean
  stock_quantity: number
}

interface ProductCardProps {
  product: Product
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, loading } = useCart()
  const { user } = useAuth()

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!user) {
      toast.error('Please login to add items to cart')
      return
    }

    if (!product.is_in_stock) {
      toast.error('Product is out of stock')
      return
    }

    try {
      await addToCart(product.id)
    } catch (error) {
      // Error is handled in the context
    }
  }

  return (
    <div className="card group overflow-hidden animate-fade-in">
      <Link to={`/products/${product.id}`}>
        <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-200">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="h-48 w-full bg-gray-100 flex items-center justify-center">
              <Package className="w-12 h-12 text-gray-400" />
            </div>
          )}
        </div>
        
        <div className="p-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
              {product.name}
            </h3>
          </div>
          
          <p className="text-sm text-gray-500 mb-3">{product.category_name}</p>
          
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-primary-600">
              ${product.price}
            </span>
            
            <div className="flex items-center space-x-2">
              {product.is_in_stock ? (
                <span className="text-xs text-green-600 font-medium">
                  {product.stock_quantity} in stock
                </span>
              ) : (
                <span className="text-xs text-red-600 font-medium">
                  Out of stock
                </span>
              )}
            </div>
          </div>
          
          {user && (
            <button
              onClick={handleAddToCart}
              disabled={!product.is_in_stock || loading}
              className="w-full mt-4 btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {loading ? (
                <div className="loading-spinner"></div>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          )}
        </div>
      </Link>
    </div>
  )
}

export default ProductCard