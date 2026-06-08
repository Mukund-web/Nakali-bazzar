import React from 'react'
import { Link } from 'react-router-dom'

const Banner = () => {
  return (
    <section className='mx-auto mb-10 mt-8 max-w-6xl rounded-4xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/30 sm:p-12'>
      <div className='max-w-3xl space-y-6'>
        <p className='text-sm uppercase tracking-widest text-amber-300/90'>Welcome to Nakali Bazzar</p>
        <h2 className='text-4xl font-extrabold tracking-tight text-white sm:text-5xl'>A smarter fake storefront with bold products and playful shopping.</h2>
        <p className='text-base leading-8 text-slate-300'>Discover a curated selection of trending and discounted items, with a polished interface designed for learning, exploring, and enjoying the shopping experience.</p>
        <Link to='/product' className='inline-flex items-center justify-center rounded-full bg-amber-400 px-7 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-400/20 transition hover:bg-amber-300'>
          Start Shopping
        </Link>
      </div>
    </section>
  )
}

export default Banner
