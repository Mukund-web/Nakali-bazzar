import { useContext, useState } from 'react'
import { AppContext } from '../contex/context'
import { Link, useNavigate } from 'react-router-dom'

const CardGrid = ({ product }) => {
  const { cart, addtocart, removefromcart } = useContext(AppContext)
  const [Qty, setQty] = useState(1)

  const itemincart = cart.find((item) => item.id === product.id)
  const navigation = useNavigate()

  const paymentpage = (e) => {
    e.preventDefault()
    navigation(`/products/${product.id}/Payment`, { state: { product, Qty } })
  }

  return (
    <div className='w-full p-3 sm:w-80 lg:w-80'>
      <div className='flex h-full flex-col justify-between rounded-4xl border border-slate-800 bg-slate-900/90 p-5 shadow-2xl shadow-slate-950/20 transition duration-300 hover:-translate-y-1'>
        <Link to={`/products/${product.id}`} className='space-y-4'>
          <div className='relative overflow-hidden rounded-3xl bg-slate-800'>
            <img src={product.thumbnail} alt={product.title} className='h-56 w-full object-cover transition duration-500 hover:scale-105' />
            <span className='absolute left-3 top-3 rounded-full bg-amber-400/95 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-950'>
              {product.category}
            </span>
          </div>
          <div>
            <h3 className='text-xl font-semibold text-white'>{product.title}</h3>
            <p className='mt-3 text-sm leading-6 text-slate-400'>{product.description}</p>
          </div>
        </Link>

        <div className='mt-5 flex flex-wrap items-center gap-2 text-sm text-slate-300'>
          <span className='rounded-full bg-slate-800 px-3 py-1 text-amber-300'>${product.price.toFixed(2)}</span>
          <span className='rounded-full bg-slate-800 px-3 py-1'>{product.rating} ★</span>
          <span className='rounded-full bg-emerald-500/15 px-3 py-1 text-emerald-300'>{product.stock} in stock</span>
        </div>

        <div className='mt-6 grid gap-3 sm:grid-cols-2'>
          <button
            type='button'
            onClick={paymentpage}
            className='rounded-full bg-amber-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300'>
            Buy now
          </button>
          <button
            type='button'
            onClick={(e) => {
              e.preventDefault()
              if (!itemincart) {
                addtocart(product)
              } else {
                removefromcart(product.id)
              }
            }}
            className='rounded-full bg-slate-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700'>
            {itemincart ? 'Remove' : 'Add to cart'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default CardGrid
