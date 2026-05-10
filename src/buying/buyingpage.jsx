import React, { useContext, useState } from 'react'
import { AppContext } from '../contex/context';
import { Link, useParams } from 'react-router-dom'

const UPIModal = ({ onClose }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white rounded-2xl p-6 w-96 shadow-xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Pay via UPI</h2>
        <button onClick={onClose} className="text-gray-500 hover:text-black text-2xl">&times;</button>
      </div>
      <p className="text-sm text-gray-500 mb-4">Enter your UPI ID to proceed with payment</p>
      <input
        type="text"
        placeholder="yourname@upi"
        className="w-full border-2 border-gray-200 rounded-xl px-4 py-2 mb-4 focus:outline-none focus:border-blue-400"
      />
      <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-xl transition">
        Pay Now
      </button>
      <button onClick={onClose} className="w-full mt-2 text-gray-400 hover:text-gray-600 text-sm py-1">
        Cancel
      </button>
    </div>
  </div>
);

const CardModal = ({ onClose }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white rounded-2xl p-6 w-96 shadow-xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Pay via Card</h2>
        <button onClick={onClose} className="text-gray-500 hover:text-black text-2xl">&times;</button>
      </div>
      <p className="text-sm text-gray-500 mb-4">Enter your card details securely</p>
      <input
        type="text"
        placeholder="Card Number"
        maxLength={19}
        className="w-full border-2 border-gray-200 rounded-xl px-4 py-2 mb-3 focus:outline-none focus:border-purple-400"
      />
      <div className="flex gap-3 mb-3">
        <input
          type="text"
          placeholder="MM / YY"
          maxLength={5}
          className="w-1/2 border-2 border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:border-purple-400"
        />
        <input
          type="password"
          placeholder="CVV"
          maxLength={3}
          className="w-1/2 border-2 border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:border-purple-400"
        />
      </div>
      <input
        type="text"
        placeholder="Cardholder Name"
        className="w-full border-2 border-gray-200 rounded-xl px-4 py-2 mb-4 focus:outline-none focus:border-purple-400"
      />
      <button className="w-full bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 rounded-xl transition">
        Pay Securely
      </button>
      <button onClick={onClose} className="w-full mt-2 text-gray-400 hover:text-gray-600 text-sm py-1">
        Cancel
      </button>
    </div>
  </div>
);

const CODModal = ({ onClose }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white rounded-2xl p-6 w-96 shadow-xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Cash on Delivery</h2>
        <button onClick={onClose} className="text-gray-500 hover:text-black text-2xl">&times;</button>
      </div>
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4 text-sm text-green-700">
        ✅ Pay when your order arrives at your doorstep. No advance payment needed.
      </div>
      <div className="text-sm text-gray-500 mb-1">Delivery Address</div>
      <textarea
        placeholder="Enter your full delivery address..."
        rows={3}
        className="w-full border-2 border-gray-200 rounded-xl px-4 py-2 mb-3 focus:outline-none focus:border-green-400 resize-none"
      />
      <input
        type="tel"
        placeholder="Mobile Number"
        maxLength={10}
        className="w-full border-2 border-gray-200 rounded-xl px-4 py-2 mb-4 focus:outline-none focus:border-green-400"
      />
      <button className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-xl transition">
        Confirm Order
      </button>
      <button onClick={onClose} className="w-full mt-2 text-gray-400 hover:text-gray-600 text-sm py-1">
        Cancel
      </button>
    </div>
  </div>
);

const Buyingpage = () => {
  const { product } = useContext(AppContext);
  const [activeModal, setActiveModal] = useState(null); // 'upi' | 'card' | 'cod' | null

  let { productid } = useParams();
  let buyingproduct = product.find((product) => product.id === parseInt(productid));

  return (
    <div className='min-h-screen flex mt-8 gap-5'>
      
      {activeModal === 'upi' && <UPIModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'card' && <CardModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'cod' && <CODModal onClose={() => setActiveModal(null)} />}

      <div>
        <img src={buyingproduct.thumbnail} />
      </div>
      <div className='flex flex-col gap-y-4'>
        <h1 className='text-2xl font-bold'>{buyingproduct.title}</h1>
        <h2 className='text-xl font-semibold'>{buyingproduct.price .toFixed(2)}</h2>
        <div className='flex gap-4 mt-3.5'>
          <button
            onClick={() => setActiveModal('upi')}
            className='h-40 w-40 cursor-pointer rounded-2xl border-2 p-2 hover:scale-105 transition ease-in-out'
          >
            <img src='/UPi.jpeg' />
          </button>
          <button
            onClick={() => setActiveModal('card')}
            className='h-40 w-40 cursor-pointer rounded-2xl border-2 p-2 hover:scale-105 transition ease-in-out'
          >
            <img src='/Card.jpeg' />
          </button>
          <button
            onClick={() => setActiveModal('cod')}
            className='h-40 w-40 cursor-pointer rounded-2xl border-2 p-2 hover:scale-105 transition ease-in-out'
          >
            <img src='/Cod.jpeg' />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Buyingpage;