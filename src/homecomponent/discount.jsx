import React from 'react'
import Discountcard from './discountcard'

const Discount = () => {
  return (
    <section className='mx-auto mb-16 max-w-6xl rounded-4xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/20'>
      <div className='mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between'>
        <div>
          <h2 className='text-2xl font-bold text-white'>Discount Products</h2>
          <p className='mt-2 text-sm text-slate-400'>Grab the latest markdowns and limited-time deals.</p>
        </div>
      </div>
      <Discountcard />
    </section>
  )
}

export default Discount
