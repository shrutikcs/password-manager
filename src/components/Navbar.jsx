import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-black text-gray-300 flex justify-between items-center px-4 h-12'>
        <div className="logo font-bold">
          <span className="text-violet-500">&lt;</span>
          <span className="text-gray-200">Pass</span>
          <span className="text-violet-500">OP/&gt;</span>
        </div>
        <ul> 
            <li className='flex gap-4 text-gray-300'>
                <a className='hover:font-bold' href="/">Home</a>
                <a className='hover:font-bold' href="#">About</a>
                <a className='hover:font-bold' href="#">Contact</a>
            </li>
        </ul>

    </nav>
  )
}

export default Navbar
