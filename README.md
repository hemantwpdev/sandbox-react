# React Sandbox - Multi-Purpose Application

## 🔗 Live Preview

**[Live Preview: https://react-sandbox-hpt.netlify.app/](https://react-sandbox-hpt.netlify.app/)**

---

## 📋 Project Overview

React Sandbox is a feature-rich, full-stack web application built with React and modern JavaScript technologies. This project demonstrates a complete implementation of a multi-page application with user authentication, data fetching, state management, form handling, and responsive UI. The application integrates multiple public APIs and provides a seamless user experience with protected routes, real-time data management, and an intuitive shopping cart system.

---

## ✨ Features

- **User Authentication**: Secure login system with protected routes to control access to premium features
- **Posts Management**: Browse, view posts with detailed comments and interactions
- **Products Catalog**: Display and manage products with detailed product pages and filtering capabilities
- **Shopping Cart**: Add, remove, and manage products in a persistent shopping cart with checkout functionality
- **Recipe Browser**: Explore recipes with meal type filtering and detailed recipe information
- **Responsive Design**: Mobile-friendly interface that works seamlessly across all devices
- **Protected Routes**: Authorization-based page access to ensure only authenticated users can access certain features
- **Dashboard**: Personalized user dashboard for account management and activity overview
- **Real-time Data Management**: Efficient data fetching and caching with React Query for optimal performance
- **Form Validation**: Robust client-side form validation using React Hook Form
- **Icon Integration**: Beautiful and consistent icons throughout the application

---

## 📦 Dependencies & Libraries

### Core Framework
- **React** (v19.2.0) - JavaScript library for building user interfaces with reusable components
- **React DOM** (v19.2.0) - React package for rendering components to the DOM

### Routing & Navigation
- **React Router** (v7.11.0) - Declarative routing library for client-side navigation and URL management
- **React Router DOM** (v7.11.0) - DOM bindings for React Router, enabling seamless page transitions without full reloads

### State Management & Data Fetching
- **@tanstack/react-query** (v5.90.16) - Powerful server state management library for fetching, caching, and synchronizing server data with automatic updates
- **@tanstack/react-query-devtools** (v5.91.2) - Developer tools extension for debugging and monitoring React Query operations

### HTTP Requests
- **Axios** (v1.13.2) - Promise-based HTTP client for making API requests with interceptors for authentication and error handling

### UI Components & Styling
- **Bootstrap** (v5.3.8) - Popular CSS framework providing pre-designed responsive components and grid system
- **React Bootstrap** (v2.10.10) - React components for Bootstrap, replacing HTML/CSS with reusable React components
- **React Bootstrap Multiselect** (v2.4.1) - Multi-select dropdown component built on Bootstrap for filtering and selection

### Forms & Icons
- **React Hook Form** (v7.69.0) - Lightweight library for efficient form state management with validation and error handling
- **React Icons** (v5.5.0) - Collection of popular icon libraries integrated as React components for consistent icon usage

### Build & Development Tools
- **Vite** (v7.2.4) - Ultra-fast build tool and development server providing instant HMR (Hot Module Replacement)
- **@vitejs/plugin-react** (v5.1.1) - Vite plugin for React with Fast Refresh support for seamless development experience
- **ESLint** (v9.39.1) - Code quality tool that identifies and reports code patterns for maintaining consistent coding standards

---

## 📁 Project Structure

```
sandbox-react/
├── public/                    # Static assets and favicon
├── src/
│   ├── Api/                  # API integration modules
│   │   ├── AuthenticationApi.jsx    # Authentication endpoints
│   │   ├── PostsApi.jsx             # Posts API calls
│   │   ├── ProductsApi.jsx          # Products API calls
│   │   └── RecipesApi.jsx           # Recipes API calls
│   ├── assets/               # Image and media files
│   ├── Components/           # Reusable React components
│   │   ├── ProtectedRoute.jsx       # Authentication wrapper component
│   │   └── layout/
│   │       ├── Header.jsx           # Navigation header
│   │       ├── Footer.jsx           # Page footer
│   │       └── Layout.jsx           # Main layout wrapper
│   ├── context/              # React Context API state management
│   │   ├── AuthContext.jsx          # Authentication state
│   │   └── CartContext.jsx          # Shopping cart state
│   ├── pages/                # Page components
│   │   ├── Home.jsx                 # Landing page
│   │   ├── Login.jsx                # Authentication page
│   │   ├── Dashboard.jsx            # User dashboard
│   │   ├── Posts.jsx & PostDetails.jsx   # Posts pages
│   │   ├── Products.jsx & ProductDetails.jsx  # Products pages
│   │   ├── Recipes.jsx, RecipeDetails.jsx & MealTypeRecipes.jsx  # Recipe pages
│   │   ├── Cart.jsx                 # Shopping cart page
│   │   └── 404.jsx                  # Error page
│   ├── utils/                # Utility functions
│   │   └── cart.js           # Cart helper functions
│   ├── App.jsx               # Root component with routing
│   ├── axiosInterceptor.jsx  # HTTP request/response interceptors
│   ├── main.jsx              # Application entry point
│   ├── index.css             # Global styles
│   └── App.css               # App component styles
├── index.html                # HTML entry point
├── package.json              # Project dependencies and scripts
├── vite.config.js            # Vite configuration
└── eslint.config.js          # ESLint configuration
```

---

## 🔐 Environment Variables

Currently, this project uses public APIs and does not require environment variables.

```
VITE_API_BASE_URL=your_api_url_here
VITE_API_KEY=your_api_key_here
```

**Note:** Environment variables prefixed with `VITE_` are accessible in the browser. Never commit sensitive credentials to version control.

---

## 🚀 Setup & Installation Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Step 1: Clone the Repository
```bash
git clone https://github.com/hemantwpdev/react-sandbox.git
cd sandbox-react
```

### Step 2: Install Dependencies
Install all required packages:
```bash
npm install
```

### Step 3: Start Development Server
Launch the local development environment:
```bash
npm run dev
```
The application will be available at `http://localhost:5173` (Vite default port)

### Step 4: Build for Production
Create an optimized production build:
```bash
npm run build
```

---

## 📜 Available Scripts

Run these commands from the project root:

- **`npm run dev`** - Starts the development server with hot reload enabled. Perfect for active development
- **`npm run build`** - Creates an optimized production build in the `dist/` folder
- **`npm run preview`** - Previews the production build locally before deployment
- **`npm run lint`** - Runs ESLint to check code quality and identify potential issues

---

**Last Updated:** January 2026
