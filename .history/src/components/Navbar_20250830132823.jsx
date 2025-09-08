import React from 'react'
import {assets} from '../assets/assets'
const Navbar = () => {
  return (
     <div  className='top-0 left-0 w-full absolute z-10'>
        <div>

             <img src={assets.logo} alt="" />
         
             <ul>
             <a href="#Header" className='cursor-pointer hover: text-black-900'>Home</a>
             <a href="#Header" className='cursor-pointer hover: text-black-900'>About</a>
             <a href="#Header" className='cursor-pointer hover: text-black-900'>Projects</a>
             <a href="#Header" className='cursor-pointer hover: text-black-900'>Testimonials</a>
             </ul>
             <button class name {
                constructor(parameters) {
                    
                }
             }>Sign up</button>
        </div>

    </div>
  )
}

export default Navbar