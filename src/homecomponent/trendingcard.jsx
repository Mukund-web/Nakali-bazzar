import React, { useContext } from 'react'
import { AppContext } from '../contex/context';
import CardGrid from '../cardgrid/cardgrid';

const Trendingcard = () => {

  const { product } = useContext(AppContext);

  return (
    <div className='flex flex-wrap justify-center items-center'>
      {product
        .filter((product) => product.rating > 4.5)
        .map((product) => {
          return (
            <CardGrid
              product={product}
              key={product.id}
            />
          )
        })}
    </div>
  )
}

export default Trendingcard