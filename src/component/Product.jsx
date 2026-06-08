import { useContext, useState } from 'react'
import { AppContext } from '../contex/context'
import Cardgrid from '../cardgrid/cardgrid'

const Product = () => {
  const { product } = useContext(AppContext)
  const [categories, setCategories] = useState('all')

  const filteredProducts =
    categories === 'all' ? product : product.filter((item) => item.category === categories)

  return (
    <div className='min-h-screen py-10'>
      <div className='mx-auto max-w-6xl space-y-8'>
        <div className='rounded-4xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/30'>
          <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
            <div>
              <h1 className='text-3xl font-bold text-white'>Shop all products</h1>
              <p className='mt-2 text-slate-400'>Filter by category and explore everything we have to offer.</p>
            </div>
            <select
              value={categories}
              onChange={(e) => setCategories(e.target.value)}
              className='rounded-full border border-slate-700 bg-slate-950/80 px-4 py-3 text-lg text-white outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20'
            >
              <option value='all'>Category: All</option>
              <option value='beauty'>Beauty</option>
              <option value='fragrances'>Fragrances</option>
              <option value='furniture'>Furniture</option>
              <option value='groceries'>Groceries</option>
            </select>
          </div>
        </div>

        <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-3'>
          {filteredProducts.map((product, idx) => (
            <Cardgrid product={product} key={idx} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Product
