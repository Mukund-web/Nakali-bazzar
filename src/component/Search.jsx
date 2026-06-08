import React, { useContext, useState } from 'react'
import { AppContext } from '../contex/context'
import CardGrid from '../cardgrid/cardgrid'

const Search = () => {
  const { product } = useContext(AppContext)
  const [search, setSearch] = useState('')

  const searchProducts = product.filter((item) => {
    return item.title.toLowerCase().includes(search.toLowerCase()) || item.category.toLowerCase().includes(search.toLowerCase())
  })

  return (
    <div className='min-h-screen py-10'>
      <div className='mx-auto max-w-6xl rounded-4xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/30'>
        <div className='mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <h1 className='text-3xl font-bold text-white'>Search Products</h1>
            <p className='mt-2 text-slate-400'>Type a product name or category to find the perfect item.</p>
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type='text'
            className='w-full rounded-full border border-slate-700 bg-slate-950/80 px-5 py-3 text-lg text-white outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 sm:w-80'
            placeholder='Search by product, category, or brand'
          />
        </div>

        {searchProducts.length > 0 ? (
          <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-3'>
            {searchProducts.map((item) => (
              <CardGrid product={item} key={item.id} />
            ))}
          </div>
        ) : (
          <div className='rounded-3xl border border-dashed border-slate-700 bg-slate-950/60 p-10 text-center text-slate-400'>
            No products matched your search yet. Try a different keyword.
          </div>
        )}
      </div>
    </div>
  )
}

export default Search