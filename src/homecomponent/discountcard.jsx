import React from 'react'
import { useContext } from 'react';
import { AppContext} from '../contex/context'
import { Link } from 'react-router-dom';
import CardGrid from '../cardgrid/cardgrid';

const Discountcard = () => {

    const{product} = useContext(AppContext);
    


  return (
    <div className='flex flex-wrap justify-center items-center '>
        {product.filter((product) => product.discountPercentage > 12.5).map((product) => {
            return (
                <CardGrid product={product} key={product.id} />
            )

        })}
      
    </div>
  )
}

export default Discountcard
