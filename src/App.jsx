
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { ErrorBoundary } from 'react-error-boundary'

import Navbar from './components/Navbar'
import Products from './components/Products'
import Home from './components/Home'
import Contact from './components/Contact'
import About from './components/About'
import ErrorPage from './components/ErrorPage'
import Footer from './components/Footer'
import DisplayProduct from './components/DisplayProduct'
import Cart from './components/Cart'
import FallbackComponent from './components/FallBackComponent'

function App() {

  
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem('cart')) || []
  })


  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  return (
    <ErrorBoundary FallbackComponent={FallbackComponent}>
      <BrowserRouter>

        <Navbar cart={cart} />

        <Routes>

          {/* Redirect root path to Home */}
          <Route path="/" element={<Navigate to="/home" replace />} />

          {/* Home */}
          <Route path="/home" element={<Home />} />

          {/* About */}
          <Route path="/about" element={<About />} />

          {/* Contact */}
          <Route path="/contact" element={<Contact />} />

          {/* Products nested routes */}
          <Route path="/products" element={<Products />}>

            <Route
              index
              element={
                <DisplayProduct
                  cart={cart}
                  setCart={setCart}
                />
              }
            />

            <Route
              path=":categoryname"
              element={
                <DisplayProduct
                  cart={cart}
                  setCart={setCart}
                />
              }
            />

          </Route>

          
          <Route
            path="/products/Cart"
            element={
              <Cart
                cart={cart}
                setCart={setCart}
              />
            }
          />

         
          <Route path="*" element={<ErrorPage />} />

        </Routes>

        <Footer />

      </BrowserRouter>
    </ErrorBoundary>
  )
}

export default App
