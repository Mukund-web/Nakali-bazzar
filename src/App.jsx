import React from 'react'
import Header from './component/header'
import {  Route, Routes } from 'react-router-dom'
import Home from './component/Home'
import Product from './component/Product'
import Nopage from './component/nopage'
import Cart from './component/cart'
import Profile from './component/profile'
import Productdetail from './productdetail/Productdetail'
import Footer from './component/footer'
import Buyingpage from './buying/buyingpage'
import Search from './component/Search'



const App = () => {
  return (
    <div className='flex flex-col justify-center '>
      <Header />
      <Routes>
        <Route path='/' element={<Home /> } />
        <Route path='/product' element={<Product />} />
        <Route path='*' element={<Nopage />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/products/:productid' element={<Productdetail />} />
        <Route path='/products/:productid/Payment' element={<Buyingpage />} />
        <Route path='/Search' element={<Search />} />

      </Routes>
      <Footer />
    </div>
  )
}

export default App