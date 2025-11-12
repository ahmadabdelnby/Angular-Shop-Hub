# 🛍️ ShopHub - Modern E-Commerce Platform

<div align="center">

![Angular](https://img.shields.io/badge/Angular-19-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![RxJS](https://img.shields.io/badge/RxJS-7-B7178C?style=for-the-badge&logo=reactivex&logoColor=white)

A professional, full-featured e-commerce web application built with Angular 19 and Tailwind CSS.

[Live Demo](#) • [Report Bug](#) • [Request Feature](#)

</div>

---

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [API Integration](#api-integration)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 About

**ShopHub** is a modern, responsive e-commerce platform that provides a seamless shopping experience. Built with Angular 19's standalone components architecture and styled with Tailwind CSS, it features a professional navy and gray color scheme with smooth animations and transitions.

The application integrates with the [DummyJSON API](https://dummyjson.com) to fetch real product data and implements a complete shopping flow from browsing to checkout.

---

## ✨ Features

### 🛒 Shopping Features
- **Product Catalog**: Browse through a wide range of products with detailed information
- **Product Search & Filter**: Search and filter products by category, price, and rating
- **Product Details**: View detailed product information with image galleries
- **Shopping Cart**: Add, remove, and update product quantities
- **Persistent Cart**: Cart data persists across sessions using localStorage
- **Checkout Process**: Complete checkout flow with shipping and payment forms

### 🎨 UI/UX Features
- **Modern Sticky Navbar**: Always-accessible navigation with cart count badge
- **Sidebar Navigation**: Smooth slide-in menu for easy navigation
- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices
- **Real-time Updates**: Cart count updates automatically across all components
- **Loading States**: Elegant loading animations and error handling
- **Empty States**: User-friendly messages for empty cart and search results

### 🔐 User Features
- **Authentication Pages**: Modern login and registration forms
- **Form Validation**: Client-side validation with visual feedback
- **User-friendly Navigation**: Intuitive routing with breadcrumbs

### 🎨 Design Features
- **Professional Color Scheme**: Navy and gray theme (Slate-900, Slate-800, Blue-600, Blue-700)
- **Smooth Animations**: Transitions and hover effects throughout
- **Gradient Backgrounds**: Eye-catching gradient overlays
- **Icon System**: Comprehensive SVG icon library
- **Card-based Layouts**: Clean, modern card designs

---

## 🛠️ Tech Stack

### Frontend Framework
- **Angular 19** - Latest version with standalone components
- **TypeScript 5.7** - Type-safe development
- **RxJS 7** - Reactive programming with Observables

### Styling
- **Tailwind CSS 3** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **Autoprefixer** - Automatic vendor prefixing

### State Management
- **RxJS BehaviorSubject** - Reactive state management
- **LocalStorage** - Client-side data persistence

### HTTP & API
- **Angular HttpClient** - HTTP requests
- **DummyJSON API** - Product data source

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **Angular CLI** (v19 or higher)

```bash
npm install -g @angular/cli
```

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ahmadabdelnby/Angular-Shop-Hub.git
   cd Angular-Shop-Hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Tailwind CSS and dependencies**
   ```bash
   npm install -D tailwindcss@3 postcss autoprefixer
   ```

4. **Start the development server**
   ```bash
   npm start
   # or
   ng serve
   ```

5. **Open your browser**
   Navigate to `http://localhost:4200/`

The application will automatically reload whenever you modify any source files.

---

## 📁 Project Structure

```
E-commerce/
├── src/
│   ├── app/
│   │   ├── components/           # Reusable UI components
│   │   │   ├── header/          # Navigation header with sidebar
│   │   │   ├── product-card/    # Product display card
│   │   │   ├── product-details/ # Product detail page
│   │   │   └── products-list/   # Product listing with filters
│   │   │
│   │   ├── pages/               # Page components
│   │   │   ├── auth/           # Login/Register page
│   │   │   ├── cart/           # Shopping cart page
│   │   │   └── checkout/       # Checkout page
│   │   │
│   │   ├── models/              # TypeScript interfaces
│   │   │   ├── product.model.ts # Product data types
│   │   │   └── cart.model.ts    # Cart item types
│   │   │
│   │   ├── services/            # Angular services
│   │   │   ├── product.service.ts # Product API calls
│   │   │   └── cart.service.ts    # Cart management
│   │   │
│   │   ├── app.component.ts     # Root component
│   │   ├── app.config.ts        # App configuration
│   │   └── app.routes.ts        # Route definitions
│   │
│   ├── styles.css               # Global styles
│   └── index.html               # Main HTML file
│
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies
```

---

## 🔌 API Integration

The application uses the **DummyJSON API** for product data:

### Endpoints Used:
- `GET /products` - Fetch all products
- `GET /products/:id` - Fetch single product
- `GET /products/search?q={query}` - Search products
- `GET /products/category/{category}` - Filter by category

### Example Response:
```json
{
  "id": 1,
  "title": "iPhone 9",
  "description": "An apple mobile...",
  "price": 549,
  "discountPercentage": 12.96,
  "rating": 4.69,
  "stock": 94,
  "brand": "Apple",
  "category": "smartphones",
  "thumbnail": "https://...",
  "images": ["https://..."]
}
```

---

## 📸 Screenshots

### Home Page - Product Catalog
![Product Catalog](./screenshots/products.png)

### Product Details
![Product Details](./screenshots/details.png)

### Shopping Cart
![Shopping Cart](./screenshots/cart.png)

### Checkout Page
![Checkout](./screenshots/checkout.png)

### Login/Register
![Authentication](./screenshots/auth.png)

---

## 🏗️ Building for Production

To build the project for production:

```bash
ng build
```

The build artifacts will be stored in the `dist/` directory, optimized for performance.

To build with production configuration:

```bash
ng build --configuration production
```

---

## 🧪 Running Tests

### Unit Tests
Execute unit tests with Karma:
```bash
ng test
```

### End-to-End Tests
Run e2e tests:
```bash
ng e2e
```

---

## 🎨 Customization

### Tailwind Configuration
Modify `tailwind.config.js` to customize colors, fonts, and other design tokens:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#1e40af',
        secondary: '#64748b',
      },
    },
  },
};
```

### Routes
Add or modify routes in `src/app/app.routes.ts`:

```typescript
export const routes: Routes = [
  { path: 'products', component: ProductsListComponent },
  { path: 'cart', component: CartComponent },
  // Add your routes here
];
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Ahmad Abdelnaby**

- GitHub: [@ahmadabdelnby](https://github.com/ahmadabdelnby)
- Repository: [Angular-Shop-Hub](https://github.com/ahmadabdelnby/Angular-Shop-Hub)

---

## 🙏 Acknowledgments

- [Angular Team](https://angular.io/) - For the amazing framework
- [Tailwind CSS](https://tailwindcss.com/) - For the utility-first CSS framework
- [DummyJSON](https://dummyjson.com/) - For the free API
- [Heroicons](https://heroicons.com/) - For the beautiful SVG icons

---

## 📚 Additional Resources

- [Angular Documentation](https://angular.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [RxJS Documentation](https://rxjs.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

---

<div align="center">

Made with ❤️ using Angular and Tailwind CSS

⭐ Star this repository if you find it helpful!

</div>
