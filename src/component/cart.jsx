import React, { useContext } from 'react'
import { AppContext } from '../contex/context'
import CardGrid from '../cardgrid/cardgrid'

const Cart = () => {

  const { cart,  } = useContext(AppContext);

  console.log(cart);
  

  return (
    <div className=' flex flex-col justify-center items-center p-3 min-h-screen bg-white'>
      <h1 className='p-2.5 text-gray-400 text-2xl font-bold bg-indigo-900 rounded-2xl '>Your Cart</h1>

     <div className='flex flex-wrap'>
      {cart.map((product) => {
        return (
          <CardGrid
            product={product}
            key={product.id}
          />
        )
      })}
      </div>
    </div>
  )
}

export default Cart