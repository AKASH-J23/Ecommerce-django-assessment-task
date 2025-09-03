# E-commerce Application

A full-stack e-commerce application built with Django REST Framework and React.

## Features

### Backend (Django + DRF)
- JWT Authentication with custom user model
- Product management with categories
- Role-based permissions (Admin/Customer)
- Shopping cart functionality
- Order management system
- Celery integration for background tasks
- Comprehensive unit tests

### Frontend (React + TypeScript)
- Modern, responsive UI with Tailwind CSS
- Product browsing with search and filtering
- Shopping cart with real-time updates
- Secure checkout process
- Order history and tracking
- Admin dashboard for product/order management
- Toast notifications for user feedback

## Quick Start

### Using Docker (Recommended)

1. Clone the repository
2. Copy environment file:
   ```bash
   cp backend/.env.example backend/.env
   ```
3. Start all services:
   ```bash
   docker-compose up --build
   ```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- Admin Panel: http://localhost:8000/admin

### Manual Setup

#### Backend Setup

1. Create virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Setup environment:
   ```bash
   cd backend
   cp .env.example .env
   ```

4. Run migrations:
   ```bash
   python manage.py makemigrations accounts
   python manage.py makemigrate orders
   python manage.py makemigrate products
   python manage.py migrate
   ```

5. Create sample data:
   ```bash
   python manage.py shell
   ```
   Then run the sample data script (see below).

6. Start development server:
   ```bash
   python manage.py runserver
   ```

7. Start Celery worker (in another terminal):
   ```bash
   celery -A ecommerce worker --loglevel=info
   ```

#### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

## Sample Data

To create sample data, run this in Django shell (`python manage.py shell`):

```python
from accounts.models import User
from products.models import Category, Product

# Create admin user
admin = User.objects.create_user(
    email='admin@example.com',
    username='admin',
    password='admin123',
    user_type='admin'
)

# Create customer user
customer = User.objects.create_user(
    email='customer@example.com',
    username='customer',
    password='customer123',
    user_type='customer'
)

# Create categories
electronics = Category.objects.create(
    name='Electronics',
    description='Electronic devices and gadgets'
)

clothing = Category.objects.create(
    name='Clothing',
    description='Fashion and apparel'
)

books = Category.objects.create(
    name='Books',
    description='Books and literature'
)

# Create sample products
products_data = [
    {
        'name': 'Wireless Headphones',
        'description': 'High-quality wireless headphones with noise cancellation',
        'price': 199.99,
        'category': electronics,
        'image': 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg',
        'stock_quantity': 50
    },
    {
        'name': 'Smartphone',
        'description': 'Latest smartphone with advanced features',
        'price': 699.99,
        'category': electronics,
        'image': 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg',
        'stock_quantity': 30
    },
    {
        'name': 'Cotton T-Shirt',
        'description': 'Comfortable cotton t-shirt in various colors',
        'price': 29.99,
        'category': clothing,
        'image': 'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg',
        'stock_quantity': 100
    },
    {
        'name': 'Programming Book',
        'description': 'Learn programming with this comprehensive guide',
        'price': 49.99,
        'category': books,
        'image': 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg',
        'stock_quantity': 25
    }
]

for product_data in products_data:
    Product.objects.create(
        created_by=admin,
        **product_data
    )

print("Sample data created successfully!")
```

## API Endpoints

### Authentication
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - User login
- `GET /api/auth/profile/` - Get user profile
- `POST /api/auth/token/refresh/` - Refresh JWT token

### Products
- `GET /api/products/` - List products (with search and filtering)
- `POST /api/products/` - Create product (authenticated)
- `GET /api/products/{id}/` - Get product details
- `PUT /api/products/{id}/` - Update product (owner/admin only)
- `DELETE /api/products/{id}/` - Delete product (owner/admin only)
- `GET /api/products/categories/` - List categories
- `GET /api/products/featured/` - Get featured products

### Orders & Cart
- `GET /api/orders/cart/` - Get user's cart
- `POST /api/orders/cart/add/` - Add item to cart
- `PUT /api/orders/cart/update/{item_id}/` - Update cart item
- `DELETE /api/orders/cart/remove/{item_id}/` - Remove from cart
- `GET /api/orders/orders/` - List orders
- `POST /api/orders/orders/` - Create order
- `GET /api/orders/orders/{id}/` - Get order details

## Testing

### Backend Tests
```bash
cd backend
python manage.py test
```

### Frontend Tests
```bash
cd frontend
npm run test
```

## Demo Credentials

- **Admin**: admin@example.com / admin123
- **Customer**: customer@example.com / customer123

## Technologies Used

### Backend
- Django 4.2
- Django REST Framework
- JWT Authentication
- Celery for background tasks
- Redis for caching and message broker
- SQLite database (easily switchable to PostgreSQL)

### Frontend
- React 18 with TypeScript
- Vite for fast development
- Tailwind CSS for styling
- React Router for navigation
- Axios for API calls
- React Hot Toast for notifications

## Production Deployment

1. Update environment variables in `.env`
2. Set `DEBUG=False` in production
3. Configure proper database (PostgreSQL recommended)
4. Set up Redis for Celery
5. Configure email settings for order confirmations
6. Set up Stripe keys for payment processing

## License

This project is for educational purposes.