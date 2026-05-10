import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useContext } from 'react';
import { AppContext} from '../contex/context'
import { Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';


const Productdetail = () => {
    const{product, cart, addtocart, removefromcart} = useContext(AppContext);
    const [qty, setQty] = useState(1)

//       const itemincart = cart.find(
//    (item) => item.id === product.id
// );

    const navigation = useNavigate();

    const paymentpage = (e)=>{
    e.preventDefault();
    navigation(`/products/${productid}/Payment`,)
  }
  
let { productid } = useParams();

let singleproduct = product.find(
  (item) => item.id === parseInt(productid)
);

const itemincart = cart.find(
  (item) => item.id === singleproduct?.id
);
  return (
    <div className='flex justify-evenly gap-40 m-15     '>
      <img src={singleproduct?.thumbnail} alt={singleproduct?.title} className='h-80 w-80 cursor-pointer' />
      <div className='flex flex-col gap-8 '>
        <h1 className='text-2xl font-bold '>{singleproduct?.title} </h1>
        <h3 className='text-wrap text-xl font-semibold'>{singleproduct?.description}</h3>
        <h2 className='text-2xl font-bold'>$ {(singleproduct?.price * qty).toFixed(2)}</h2>
        <div className='flex gap-4 '>
          <h4>{singleproduct?.rating}</h4>
          <Star color="#ff9500" strokeWidth={1.75} />
        </div>
        <select
        onChange={(e)=>{
          setQty(e.target.value)
        }}
        className=' mt-4 w-40  bg-indigo-950 text-white text-xl font-semibold pr-10 px-4 py-2 rounded-md outline-none '
        >
            <option value="1">QTY : 1</option>
            <option value="2">QTY : 2</option>
            <option value="3">QTY : 3</option>
            <option value="4">QTY : 4</option>
            <option value="5">QTY : 5</option>
           
        </select>
        <div className='flex gap-10 '>
               <button onClick={paymentpage} className=' bg-amber-200 text-amber-900 px-5 py-2 rounded-lg font-bold hover:scale-105 transition cursor-pointer'>Buy</button>
            <button
             onClick={(e)=>{
                  e.preventDefault();
                  if(!itemincart){
                      addtocart(singleproduct)

                  }
                  else{
                     removefromcart(singleproduct.id)
                  }}}
            className='bg-pink-300  text-pink-900 px-5 py-2 rounded-lg font-bold hover:scale-105 transition cursor-pointer'>
               {itemincart ? `Remove `: 'Add to cart'}
            </button>
        </div>
      </div>
    </div>
  )
}

export default Productdetail