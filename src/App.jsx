import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Layout from './Components/layout/Layout'
import Home from './pages/Home'
import Posts from './pages/Posts'
import Products from './pages/Products'
import Recipes from './pages/Recipes'
import { Routes, Route, Navigate } from 'react-router'
import PostDetails from './pages/PostDetails'
import RecipeDetails from './pages/RecipeDetails'
import MealTypeRecipes from './pages/MealTypeRecipes'
import ProductDetails from './pages/ProductDetails'
import ProtectedRoute from './Components/ProtectedRoute'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Cart from './pages/Cart'
import PageNotFound from './pages/404'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Layout>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

          <Route path="/" element={<Home />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="post/:id" element={<PostDetails />} />

          <Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
          <Route path="/product/:id" element={<ProtectedRoute><ProductDetails /></ProtectedRoute>} />

          <Route path="/recipes" element={<Recipes />} />
          <Route path="/recipes/meal/:mealType" element={<MealTypeRecipes />} />
          <Route path="/recipe/:id" element={<RecipeDetails />} />

          <Route path='/cart' element={<ProtectedRoute><Cart /></ProtectedRoute>} />
          <Route path='/*' element={<PageNotFound />} />
        </Routes>
      </Layout>
    </>
  )
}

export default App
