python manage.py shell -c "
from accounts.models import User
from products.models import Category, Product

# Create admin user
admin, created = User.objects.get_or_create(
    email='admin@example.com',
    defaults={
        'username': 'admin',
        'user_type': 'admin'
    }
)
if created:
    admin.set_password('admin123')
    admin.save()

# Create customer user
customer, created = User.objects.get_or_create(
    email='customer@example.com',
    defaults={
        'username': 'customer',
        'user_type': 'customer'
    }
)
if created:
    customer.set_password('customer123')
    customer.save()

# Create categories
electronics, _ = Category.objects.get_or_create(
    name='Electronics',
    defaults={'description': 'Electronic devices and gadgets'}
)

clothing, _ = Category.objects.get_or_create(
    name='Clothing',
    defaults={'description': 'Fashion and apparel'}
)

books, _ = Category.objects.get_or_create(
    name='Books',
    defaults={'description': 'Books and literature'}
)

home, _ = Category.objects.get_or_create(
    name='Home & Garden',
    defaults={'description': 'Home improvement and garden supplies'}
)

# Create sample products
products_data = [
    {
        'name': 'Wireless Headphones',
        'description': 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear sound quality. Perfect for music lovers and professionals.',
        'price': 199.99,
        'category': electronics,
        'image': 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500',
        'stock_quantity': 50
    },
    {
        'name': 'Smartphone Pro',
        'description': 'Latest flagship smartphone with advanced camera system, 5G connectivity, and all-day battery life. Capture life in stunning detail.',
        'price': 899.99,
        'category': electronics,
        'image': 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=500',
        'stock_quantity': 30
    },
    {
        'name': 'Laptop Computer',
        'description': 'High-performance laptop with fast processor, ample storage, and sleek design. Perfect for work and entertainment.',
        'price': 1299.99,
        'category': electronics,
        'image': 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=500',
        'stock_quantity': 20
    },
    {
        'name': 'Cotton T-Shirt',
        'description': 'Comfortable 100% cotton t-shirt available in multiple colors. Soft, breathable, and perfect for everyday wear.',
        'price': 29.99,
        'category': clothing,
        'image': 'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=500',
        'stock_quantity': 100
    },
    {
        'name': 'Denim Jeans',
        'description': 'Classic denim jeans with perfect fit and durability. A wardrobe essential that never goes out of style.',
        'price': 79.99,
        'category': clothing,
        'image': 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=500',
        'stock_quantity': 75
    },
    {
        'name': 'Programming Guide',
        'description': 'Comprehensive programming guide covering modern development practices, algorithms, and best practices for developers.',
        'price': 49.99,
        'category': books,
        'image': 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=500',
        'stock_quantity': 40
    },
    {
        'name': 'Coffee Table',
        'description': 'Modern coffee table with sleek design and ample storage. Perfect centerpiece for your living room.',
        'price': 299.99,
        'category': home,
        'image': 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=500',
        'stock_quantity': 15
    },
    {
        'name': 'Plant Pot Set',
        'description': 'Beautiful ceramic plant pot set in various sizes. Perfect for indoor plants and home decoration.',
        'price': 39.99,
        'category': home,
        'image': 'https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=500',
        'stock_quantity': 60
    }
]

for product_data in products_data:
    Product.objects.get_or_create(
        name=product_data['name'],
        defaults={
            'created_by': admin,
            **product_data
        }
    )

print('Sample data created successfully!')
"
