import React from 'react'
import Trending from '../homecomponent/trending'
import Discount from "../homecomponent/discount"
import Banner from '../homecomponent/banner'

const Home = () => {
  return (
    <div className='flex flex-col justify-center items-center min-h-screen ' >
      <Banner />
     <Trending />
     <Discount />
    </div>
  )
}

export default Home
