import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center p-10 bg-gray-200 h-15'>
        <div className='w-[50%]'>
            <h3 className='text-2xl text-gray-800'>LOGO</h3>
        </div>
        <div className='w-[50%]'>
            <ul className='flex justify-center gap-24 items-center text-1.5xl font-medium h-full w-full'>
                <li className='cursor-pointer text-gray-800'>Home</li>
                <li className='cursor-pointer text-gray-800'>About</li>
                <li className='cursor-pointer text-gray-800'>Contact</li>
                <li className='cursor-pointer text-gray-800'>Login</li>
            </ul>
        </div>
    </div>
  )
}

export default Navbar