import React from 'react'
import Header from './component/header'
import { Route, Routes } from 'react-router-dom'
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
    <div className='min-h-screen bg-slate-950 text-slate-100'>
      <Header />
      <main className='mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 pb-16'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/product' element={<Product />} />
          <Route path='*' element={<Nopage />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/products/:productid' element={<Productdetail />} />
          <Route path='/products/:productid/Payment' element={<Buyingpage />} />
          <Route path='/Search' element={<Search />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App