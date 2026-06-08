import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import logo from '../assets/logo.svg'
import { Search, ShoppingCart } from 'lucide-react'
 
const Header = () => {
  return (
    <header className='sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl shadow-sm'>
      <div className='mx-auto flex h-20 max-w-screen-2xl items-center justify-between px-4 sm:px-6 lg:px-8'>
        <Link to='/' className='flex items-center gap-3'>
          <img src={logo} alt='Nakali Bazzar' className='h-14 w-14 rounded-3xl border border-slate-800 bg-slate-900 p-2' />
          <div className='hidden sm:block'>
            <p className='text-xs uppercase tracking-widest text-slate-500'>Nakali</p>
            <h1 className='text-lg font-semibold tracking-tight text-white'>Bazzar</h1>
          </div>
        </Link>

        <nav className='hidden lg:flex items-center gap-6 text-sm text-slate-300'>
          <NavLink to='/' className={({ isActive }) => isActive ? 'text-white font-semibold' : 'hover:text-white transition'}>Home</NavLink>
          <NavLink to='/product' className={({ isActive }) => isActive ? 'text-white font-semibold' : 'hover:text-white transition'}>Products</NavLink>
          <NavLink to='/profile' className={({ isActive }) => isActive ? 'text-white font-semibold' : 'hover:text-white transition'}>About</NavLink>
        </nav>

        <div className='flex items-center gap-3'>
          <Link to='/search' className='inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 text-slate-100 transition hover:bg-slate-700'>
            <Search className='h-5 w-5' />
          </Link>
          <Link to='/cart' className='inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-300'>
            <ShoppingCart className='h-4 w-4' />
            Cart
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header