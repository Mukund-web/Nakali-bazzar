import React from 'react'

const Footer = () => {
  return (
    <footer className='border-t border-slate-800 bg-slate-950/95 py-8 text-slate-300'>
      <div className='mx-auto flex max-w-screen-2xl flex-col gap-6 px-4 sm:px-6 lg:px-8 sm:flex-row sm:items-center sm:justify-between'>
        <p className='text-sm text-slate-400'>© 2026 Nakali Bazzar. Built for learning and frontend practice.</p>
        <a href='https://github.com/Mukund-web' target='_blank' rel='noreferrer' className='text-sm font-semibold text-amber-400 transition hover:text-amber-300'>
          Mukund
        </a>
      </div>
    </footer>
  )
}

export default Footer
