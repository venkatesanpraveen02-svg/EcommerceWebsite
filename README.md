# FashionHub - Complete E-Commerce Website

A fully functional, modern e-commerce fashion store built with **HTML, CSS, and JavaScript** using **LocalStorage** for data persistence.

## 🎯 Features

### ✅ Complete & Functional
- **30 Products** (10 Men's, 10 Women's, 10 Kids)
- **Responsive Design** (Mobile First - Works on all devices)
- **LocalStorage Persistence** (Cart, Wishlist, Orders, Users)
- **Modern UI** with Glassmorphism, Smooth Animations, and Professional Styling

### 🛍️ Shopping Features
- **Product Browsing** - Explore products by category
- **Advanced Filters** - Filter by category, type, price, and rating
- **Search Functionality** - Search products by name, brand, category
- **Sorting Options** - Sort by price (low-high, high-low), newest, best rated
- **Product Details** - View detailed information about products
- **Similar Products** - See related products on detail page

### 🛒 Cart Management
- **Add to Cart** - Add products with size selection
- **Quantity Control** - Increase/decrease quantities
- **Remove Items** - Remove products from cart
- **Automatic Calculations** - Subtotal, GST (18%), Delivery charges
- **Cart Badge** - Shows item count in navbar

### ❤️ Wishlist System
- **Add to Wishlist** - Heart icon on every product
- **Remove from Wishlist** - Easy wishlist management
- **Wishlist Badge** - Shows item count
- **View Wishlist** - Dedicated wishlist page
- **Move to Cart** - Quick action to add to cart

### 👤 Authentication
- **Login System** - Secure login with validation
- **Registration System** - Create new accounts
- **Password Validation** - Match confirmation passwords
- **Email Verification** - Check for duplicate emails
- **Profile Page** - View user information and stats
- **Demo Account** - Email: demo@fashionhub.com, Password: 123456

### 💳 Checkout & Payment
- **Address Form** - Complete shipping address
- **Order Summary** - View items before checkout
- **Multiple Payment Methods**:
  - UPI (with validation)
  - Credit/Debit Card (with CVV and expiry validation)
  - Cash on Delivery
- **Order Confirmation** - Display order number and delivery date
- **Order Success Page** - Beautiful success message

### 📊 Additional Features
- **Sticky Navbar** - Always accessible navigation
- **Mobile Menu Toggle** - Hamburger menu for mobile
- **User Dropdown** - Quick access to profile and logout
- **Order History** - Track all placed orders
- **Footer** - Complete with multiple sections
- **Newsletter Signup** - Email subscription section
- **Product Reviews** - Sample reviews on product pages

## 📁 Project Structure

```
FashionHub/
├── index.html              # Home page with hero, categories, trending products
├── shop.html               # Product listing with filters and sorting
├── product.html            # Product details page
├── cart.html               # Shopping cart
├── wishlist.html           # Wishlist page
├── login.html              # Login page
├── register.html           # Registration page
├── profile.html            # User profile page
├── checkout.html           # Checkout with payment options
├── success.html            # Order confirmation page
├── css/
│   └── style.css           # Complete responsive CSS (1000+ lines)
├── js/
│   ├── products.js         # 30 product database with helper functions
│   └── script.js           # All functionality (800+ lines)
└── images/                 # Images directory (empty, uses SVG placeholders)
```

## 🎨 Design Features

### Responsive Breakpoints
- **Mobile**: 320px+
- **Tablet**: 768px+
- **Laptop**: 1024px+
- **Desktop**: 1440px+

### Modern UI Elements
- ✨ Glassmorphism effects
- 🎨 Smooth animations and transitions
- 💜 Gradient buttons and accents
- 🎯 Hover effects on products
- 📱 Mobile-first responsive design
- 🎭 Professional color scheme

### CSS Features
- CSS Grid and Flexbox
- CSS Variables for theming
- Media queries for responsiveness
- Smooth animations with keyframes
- Professional spacing and typography

## 🔧 Technical Implementation

### LocalStorage Keys
- `users` - Registered user accounts
- `loggedInUser` - Currently logged-in user
- `cart` - Shopping cart items
- `wishlist` - Wishlist items
- `orders` - Order history

### JavaScript Functions
- **Authentication**: login(), register(), logout(), isLoggedIn()
- **Cart**: addToCart(), removeFromCart(), updateCartQuantity()
- **Wishlist**: addToWishlist(), removeFromWishlist(), toggleWishlist()
- **Products**: renderProducts(), searchProducts(), filterProducts(), sortProducts()
- **Checkout**: renderCheckout(), placeOrder()
- **Notifications**: showNotification()

### Data Persistence
All data is automatically saved to LocalStorage:
- User accounts persist after registration
- Cart items remain after page refresh
- Wishlist items are saved permanently
- Orders history is maintained
- Login state persists until logout

## 🚀 How to Use

### 1. **Open the Website**
   - Open `index.html` in a web browser
   - Or open it in VS Code's Live Server

### 2. **Register/Login**
   - Click on "Register" to create a new account
   - Or use Demo Account:
     - Email: `demo@fashionhub.com`
     - Password: `123456`

### 3. **Browse Products**
   - Navigate to "Shop" page
   - Use filters to find products
   - Click on products to see details

### 4. **Add to Cart/Wishlist**
   - Click "Add to Cart" button
   - Click heart icon to add to wishlist
   - Badges update automatically

### 5. **Checkout**
   - Go to cart and review items
   - Click "Proceed to Checkout"
   - Fill shipping address
   - Select payment method
   - Place order
   - See confirmation page

## 📦 Product Database

The database includes 30 carefully categorized products:

**Men's Products**: T-Shirts, Shirts, Jeans, Jackets, Shoes
- Classic Black T-Shirt, Blue Denim Jeans, Formal White Shirt
- Leather Jacket Brown, Running Shoes Black, Casual Grey Hoodie
- Chino Khaki Pants, Polo Shirt Navy, Denim Jacket Blue
- Casual Sneakers White

**Women's Products**: Dresses, Jeans, T-Shirts, Jackets, Shoes
- Pink Casual Dress, Black Skinny Jeans, White Crop Top
- Denim Jacket Light Blue, Women's Running Shoes
- Floral Summer Dress, Black Yoga Pants, Striped Casual Shirt
- Leather Crossbody Bag, Casual Sneakers Pink

**Kids Products**: T-Shirts, Shorts, Hoodies, Dresses, Jackets
- Kids Blue T-Shirt, Kids Denim Shorts, Kids Grey Hoodie
- Kids Colorful Dress, Kids Sport Shoes, Kids Graphic T-Shirt
- Kids Denim Jacket, Kids Cargo Pants, Kids Winter Jacket
- Kids Casual Sneakers

## 💡 Key Highlights

✅ **No External Dependencies** - Pure HTML, CSS, JavaScript
✅ **Complete Functionality** - All features working perfectly
✅ **LocalStorage Persistence** - Data saves automatically
✅ **Mobile Responsive** - Works on all screen sizes
✅ **Professional Design** - Modern, attractive UI
✅ **Easy to Customize** - Clean, well-organized code
✅ **No Placeholders** - All features fully implemented
✅ **Demo Account** - Ready to test immediately

## 🎓 Learning Value

Perfect for learning:
- HTML structure and semantics
- CSS Grid and Flexbox
- CSS Variables and responsive design
- JavaScript fundamentals
- DOM manipulation
- LocalStorage API
- Form validation
- Event handling
- Functional programming
- State management

## 💻 Browser Support

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Notes

- All product images use SVG placeholders (no external images)
- All data is stored locally in browser
- No server-side backend required
- Perfect for offline demo
- Can be deployed on any static hosting

## 🎉 Ready to Use!

The website is **100% functional** and ready to use:
1. Open `index.html` in a browser
2. Register a new account or use demo credentials
3. Start shopping!

---

**Created with ❤️ for fashion lovers | FashionHub 2024**
