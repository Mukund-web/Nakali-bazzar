import React from 'react'
import Rightheader from './rightheader'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.svg'
import { Search } from 'lucide-react';
 
const Header = () => {
  return (
    <div className="h-20 p-10 bg-indigo-950 text-white flex justify-between items-center">
      <Link to='/'>
        <img src={logo} alt="Logo" className="h-20 rounded " />
      </Link>
      <button className=' hover:border-2 border-amber-500 hover:text-amber-500  p-1.5 text-xl rounded-4xl '><Link to='/search'><Search /></Link></button>
      
      <Rightheader />
    </div>
  )
}

export default Header