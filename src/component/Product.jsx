import {useContext, useState} from 'react'
import { AppContext} from '../contex/context'
import { Link } from 'react-router-dom';
import Cardgrid from '../cardgrid/cardgrid';

const Product = () => {

  const{product} = useContext(AppContext);
  const [categories, setCategories] = useState('all');
    const filteredProducts = categories === "all"
    ? product
    : product.filter((item) => item.category === categories);

  return (
    <div>
        <div className='flex justify-end items-end ml-4'>
        <select
        value={categories}
        onChange={(e) => setCategories(e.target.value)}
        className=" mt-4  bg-indigo-950 text-white text-xl font-semibold pr-10 px-4 py-2 rounded-md outline-none">
            <option value="all">Category : All</option>
            <option value="beauty">beauty</option>
            <option value="fragrances">fragrances</option>
            <option value="furniture">furniture</option>
            <option value="groceries">groceries</option>
           
        </select>
        </div>
        
       <div className='flex flex-wrap items-center justify-center  '>
        {filteredProducts.map((product ,idx)=>{
            return(
                <Cardgrid product={product} key={idx}/>
            )

        })}
      
    </div>
    </div>
  )
}

export default Product
