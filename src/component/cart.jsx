import React, { useContext } from 'react'
import { AppContext } from '../contex/context'
import CardGrid from '../cardgrid/cardgrid'

const Cart = () => {
  const { cart } = useContext(AppContext)

  return (
    <div className='min-h-screen py-10'>
      <div className='mx-auto max-w-6xl space-y-6'>
        <div className='rounded-4xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/30'>
          <h1 className='text-3xl font-bold text-white'>Your Cart</h1>
          <p className='mt-2 text-slate-400'>Review your selected items and continue to checkout.</p>
        </div>

        {cart.length > 0 ? (
          <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-3'>
            {cart.map((product) => (
              <CardGrid product={product} key={product.id} />
            ))}
          </div>
        ) : (
          <div className='rounded-3xl border border-dashed border-slate-700 bg-slate-950/70 p-10 text-center text-slate-400'>
            Your cart is empty. Add items from the product list to begin shopping.
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart