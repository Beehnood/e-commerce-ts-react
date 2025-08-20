import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <div>
        <footer className='bg-gray-900 '>
            <ul className='flex  justify-around items-center h-32 container '>
                <li className='text-white flex '><Link to='#'>contact</Link></li>
                <li className='text-white flex '><Link to='#'>contact</Link></li>
                <li className='text-white flex '><Link to='#'>contact</Link></li>
            </ul>
        </footer>
    </div>
  )
}

export default Footer