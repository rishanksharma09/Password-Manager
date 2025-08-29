import React from 'react'

const Navbar = () => {
  return (
    <div className=" bg-slate-900 text-white p-4 flex justify-between items-center px-10">
        <h1 className='text-2xl font-bold hover:cursor-pointer'>Bhoola</h1>
      <ul className='flex gap-6'>
        <li className='hover:cursor-pointer hover:underline font-semibold'>Home</li>
        <li className='hover:cursor-pointer hover:underline font-semibold'>About</li>
        <li className='hover:cursor-pointer hover:underline font-semibold'>Contact</li>
      </ul>
    </div>
  )
}

export default Navbar
