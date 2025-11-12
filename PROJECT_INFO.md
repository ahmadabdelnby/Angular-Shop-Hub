# ShopHub - E-Commerce Application

## 🚀 Overview
ShopHub is a modern, professional e-commerce web application built with Angular 19 and Tailwind CSS. It features a sleek, responsive design with navy blue and gray color scheme, showcasing products from the DummyJSON API.

## ✨ Features

### 🎨 Design
- **Professional UI/UX**: Clean, modern interface with smooth animations
- **Responsive Design**: Fully responsive layout that works on all devices
- **Color Scheme**: Navy blue and gray theme for a professional look
- **Tailwind CSS**: Utility-first CSS framework for rapid development

### 🛍️ Functionality
- **Product Listing**: Grid view of all products with filtering and sorting
- **Product Details**: Detailed product pages with images, reviews, and specifications
- **Category Filtering**: Filter products by category
- **Sorting Options**: Sort by price, rating, and name
- **Search Functionality**: Quick product search (UI ready)
- **Shopping Cart**: Add to cart functionality (UI ready)
- **Product Reviews**: Customer reviews and ratings display

### 🏗️ Architecture
- **Standalone Components**: Modern Angular standalone components
- **Service Layer**: Centralized API service for data management
- **TypeScript Models**: Strongly typed interfaces for all data structures
- **Reactive Programming**: RxJS observables for async operations
- **Lazy Loading**: Optimized routing for better performance

## 🛠️ Technologies

- **Frontend Framework**: Angular 19
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **HTTP Client**: Angular HttpClient
- **Routing**: Angular Router
- **API**: DummyJSON Products API

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd E-commerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200/`

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── header/              # Navigation header
│   │   ├── product-card/        # Reusable product card
│   │   ├── products-list/       # Products listing page
│   │   └── product-details/     # Product detail page
│   ├── models/
│   │   └── product.model.ts     # TypeScript interfaces
│   ├── services/
│   │   └── product.service.ts   # API service
│   ├── app.config.ts            # App configuration
│   ├── app.routes.ts            # Route definitions
│   └── app.ts                   # Root component
├── styles.css                   # Global styles + Tailwind
└── tailwind.config.js           # Tailwind configuration
```

## 🎯 Key Components

### Header Component
- Responsive navigation bar
- Search functionality
- Shopping cart icon
- Mobile-friendly menu

### Product Card Component
- Product image with hover effects
- Price with discount display
- Rating and reviews
- Stock status indicators
- Add to cart button

### Products List Component
- Category filtering
- Sort options (price, rating, name)
- Grid layout
- Loading and error states
- Empty state handling

### Product Details Component
- Image gallery with thumbnails
- Detailed product information
- Quantity selector
- Customer reviews section
- Specifications display

## 🌐 API Integration

The application uses the [DummyJSON API](https://dummyjson.com/products) for product data:
- `GET /products` - Get all products
- `GET /products/:id` - Get single product
- `GET /products/category/:category` - Get products by category
- `GET /products/search?q=:query` - Search products

## 🎨 Styling

The application uses Tailwind CSS with a custom color palette:
- **Primary**: Navy blue shades (slate-900, slate-800)
- **Secondary**: Blue accent colors (blue-600, blue-700)
- **Neutral**: Gray shades for backgrounds and text
- **Accents**: Red for discounts, green for stock status

## 🚀 Building for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## ✅ Best Practices

- ✨ Standalone Components for better modularity
- 🔒 TypeScript for type safety
- 🎯 Reactive programming with RxJS
- ♻️ Reusable components
- 📦 Lazy loading for optimal performance
- 🎨 Tailwind CSS for consistent styling
- 📱 Mobile-first responsive design

## 🔮 Future Enhancements

- [ ] User authentication
- [ ] Shopping cart persistence
- [ ] Wishlist functionality
- [ ] Product comparison
- [ ] Advanced search filters
- [ ] User reviews and ratings
- [ ] Order management
- [ ] Payment integration

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Developer

Built with ❤️ using Angular and Tailwind CSS

---

**Note**: This is a demo application using dummy data from DummyJSON API. It's designed to showcase modern Angular development practices and professional UI/UX design.
