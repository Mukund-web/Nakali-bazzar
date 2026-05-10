import React from 'react'
import { Link } from 'react-router-dom'

const Banner = () => {
  return (
    <div className='h-70 w-full bg-orange-700 border border-indigo-400 flex items-end justify-center p-5 '>
      <Link to='/product' className='text-3xl font-bold text-white bg-black px-2.5 py-2 rounded-xl hover:scale-105 transition ease-in-out cursor-pointer'>
        Start Shopping
      </Link>
    </div> 
  )
}

export default Banner
