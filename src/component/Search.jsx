import React, { useContext, useState } from 'react'
import { AppContext } from '../contex/context'
import Product from './Product'
import CardGrid from '../cardgrid/cardgrid'

const Search = () => {

    const{product} = useContext(AppContext);
    const [search, setSearch] = useState('')
   
    const searchProducts = product.filter((item) => {
        return item.title.toLowerCase().includes(search.toLowerCase()) || item.category.toLowerCase().includes(search.toLowerCase())
    });

  return (
    <div className='p-6 min-h-screen bg-white '>

    <div>
      <label className=' text-2xl font-medium '> Search : </label>
      <input
      value={search}
      onChange={(e)=>{
        setSearch(e.target.value)
      }}
      type="text" className='text-2xl font-semibold border-2 border-black rounded-3xl p-2.5' placeholder='Beaty, Groserias'/>

      <div>
         

    <div className='flex flex-wrap items-center justify-center'>
     {searchProducts.map((item)=>{
return(<CardGrid product={item} key={item.id} />)
     })}
    </div>

      </div>
    </div>

  

    </div>
  )
}

export default Search