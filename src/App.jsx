import React from 'react'
import Layout from './Components/Layout'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Product from './Pages/Product'
import Phone from './Pages/Phone'
import Laptop from './Pages/Laptop'
import Earphones from './Pages/Earphones'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout />}>

            <Route index element={<Home />} />
            <Route path='about' element={<About />} />

            {/* Products */}
            <Route path='product' element={<Product />}>
              <Route path='Phone' element={<Phone />} />
              <Route path='Laptop' element={<Laptop />} />
              <Route path='Earphone' element={<Earphones />} />
            </Route>

          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App