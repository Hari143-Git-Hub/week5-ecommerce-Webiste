# Advanced E-commerce Frontend

## Project Overview

This project is a modern **E-commerce Frontend application** developed using **React.js**. The application allows users to browse products, search and filter items, view product details, manage a shopping cart, and simulate a checkout process. It demonstrates modern frontend development practices such as component-based architecture, state management, responsive design, and API integration.

## Features

* User Login and Registration (Authentication Simulation)
* Product Catalog with Category Filtering
* Product Search Functionality
* Product Detail Page
* Add to Cart / Remove from Cart
* Shopping Cart with Quantity Management
* Checkout Page Simulation
* Protected Routes (Login required to access store)
* Responsive UI using Tailwind CSS
* API-based product data fetching

## Technologies Used

* React.js
* Redux Toolkit
* React Router DOM
* Tailwind CSS
* JavaScript (ES6+)
* Axios
* LocalStorage

## Project Structure

```
week5-ecommerce-frontend
│
├── src
│   ├── components
│   │   ├── Header
│   │   ├── ProductCard
│   │   ├── Cart
│   │   ├── Checkout
│   │   └── common
│   │
│   ├── pages
│   │   ├── Home.jsx
│   │   ├── ProductList.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── CartPage.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   │
│   ├── store
│   │   ├── cartSlice.js
│   │   └── store.js
│   │
│   ├── services
│   │   └── api.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── public
├── package.json
└── README.md
```

## Setup Instructions

### 1. Clone the repository

```
git clone https://github.com/yourusername/week5-ecommerce-frontend.git
```

### 2. Navigate to project folder

```
cd week5-ecommerce-frontend
```

### 3. Install dependencies

```
npm install
```

### 4. Run the project

```
npm run dev
```

The application will run at:

```
http://localhost:5173
```

## API Used

The project uses the **DummyJSON API** to fetch product data.

Example API Endpoint:

```
https://dummyjson.com/products
```

## Learning Outcomes

This project helped implement the following concepts:

* React Component Architecture
* State Management using Redux
* Routing using React Router
* API Integration
* Responsive UI Design
* User Authentication Simulation


