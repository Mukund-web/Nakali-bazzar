import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react';
import { UserRound } from 'lucide-react';
import { ShoppingBasket } from 'lucide-react';
import { HouseHeart } from 'lucide-react';


const Rightheader = () => {
  return (
    <div className='flex justify-between gap-6 items-center '>
      <button className=' hover:border-2 border-amber-500 hover:text-amber-500  p-1.5 text-xl  '><Link to='/'><HouseHeart /></Link></button>
      <button className=' hover:border-2 border-amber-500 hover:text-amber-500 p-1.5 text-xl  ' ><Link to='/product'> <ShoppingBasket /></Link></button>
      <button className=' hover:text-amber-500 hover:border-2 border-amber-500 p-1.5 text-xl' ><Link to='/profile' ><UserRound /></Link></button>
      <button className='hover:text-amber-500 hover:border-2 border-amber-500 p-1.5 text-xl' ><Link to='/Cart'><ShoppingCart /></Link></button>
    </div>
  )
}

export default Rightheader
