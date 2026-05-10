import React from 'react'

const Nopage = () => {
  return (
    
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-center px-6">
      <p className="text-sm font-medium tracking-widest text-gray-400 uppercase mb-4">404 Error</p>
      <h1 className="text-8xl font-black text-gray-900 mb-4">404</h1>
      <h2 className="text-xl font-semibold text-gray-800 mb-2">Page not found</h2>
      <p className="text-gray-400 text-sm mb-8 max-w-xs">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex gap-3">
        <a href="/" className="px-5 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-700 transition-colors">
          Go home
        </a>
        <a href="/contact" className="px-5 py-2.5 border border-gray-200 text-gray-600 text-sm font-medium rounded-full hover:border-gray-400 transition-colors">
          Contact us
        </a>
      </div>
    </div>
 
  )
}

export default Nopage
