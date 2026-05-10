import {useContext, useState} from 'react'
import { AppContext } from '../contex/context';
import { Link, useNavigate } from 'react-router-dom';

const CardGrid = ({ product }) => {

  const { cart, addtocart, removefromcart } = useContext(AppContext);
  
  const [Qty, setQty] = useState(1)
  const [addQty, setaddQty] = useState(1)

  const itemincart = cart.find(
   (item) => item.id === product.id
);


  const navigation = useNavigate();

  const paymentpage = (e)=>{
    e.preventDefault();
    navigation(`/products/${product.id}/Payment`, {state:{product, Qty}})
  }

  return (
    <div className='flex flex-wrap justify-center items-center lg:flex  lg:justify-start lg:items-start '>
      <div>
        <div className=' h-110 w-70  rounded-2xl border-2 bg-indigo-900 border-indigo-400 overflow-hidden
 p-5 m-5 cursor-pointer hover:scale-105 transition ease-in-out '>
        <Link key={product.id} to={`/products/${product.id}`} className=' flex flex-col gap-y-2'>
            <img src={product.thumbnail} className='h-30 w-full flex justify-center items-center' />
            <h3 className='mt-4 text-xl font-bold text-white '>{product.title}</h3>
            <p className='text-xs font-semibold text-indigo-300' >{product.description}</p>

            <div className='flex justify-between'>
            <h4 className='mt-2 text-xl font-bold text-yellow-500 '>${(product.price * Qty).toFixed(2)}</h4>

              <div className='flex gap-x-1 items-center'>
                <button className='bg-amber-200 text-amber-900 px-3 py-1 rounded-lg font-bold hover:scale-105 transition cursor-pointer' onClick={(e)=>{
                  e.preventDefault(); 
                
                  if(Qty > 1){
                    setQty(Qty - 1)
                  }
                  }}>-</button>
            <h4 className='mt-2 text-xl font-bold text-yellow-500 '> {Qty}</h4>
             <button className='bg-amber-200 text-amber-900 px-3 py-1 rounded-lg font-bold hover:scale-105 transition cursor-pointer' onClick={(e)=>{e.preventDefault();
            if(Qty < product.stock){

              setQty(Qty + 1)
          }
            }}
              >+</button>
            </div>
            </div>
            </Link>
            <div className='flex justify-between mt-10 '>
               <button className=' bg-amber-200 text-amber-900 px-5 py-2 rounded-lg font-bold hover:scale-105 transition cursor-pointer' onClick={paymentpage}>Buy</button>

                <button
                onClick={(e)=>{
                  e.preventDefault();
                  if(!itemincart){
                      addtocart(product)

                  }
                  else{
                     removefromcart(product.id)
                  }
                }}
                 className='bg-pink-300  text-pink-900 px-5 py-2 rounded-lg font-bold hover:scale-105 transition cursor-pointer'>
                  {itemincart ? `Remove `: 'Add to cart'}
                </button>

            </div>
        </div>
      
      </div>
    </div>
  )
}

export default CardGrid
