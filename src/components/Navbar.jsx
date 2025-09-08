import React, { useState } from 'react'
import {assets} from '../assets/assets'
import { useEffect } from 'react';
const Navbar = () => {
  const [showmm , setShowmm]=useState(false);

useEffect(( )=>{
  if(showmm){
    document.body.style.overflow='hidden'
  }
  else{
    document.body.style.overflow='auto'
  }
  return ()=>{
    document.body.style.overflow='auto'
  }
  } , [showmm])






  return (

     <div  className='top-0 left-0 w-full absolute z-10'>
        <div className='mx-auto  container flex justify-between items-center px-6 py-4 md:px-20 lg:px-32 bg-transparent '>

             <img src={assets.logo} alt="" />
         
             <ul className='hidden md:flex gap-8 text-white'>
             <a href="#Header" className='cursor-pointer hover:text-gray-500'>Home</a>
             <a href="#About" className='cursor-pointer hover:text-gray-500'>About</a>
             <a href="#Projects" className='cursor-pointer hover:text-gray-500'>Projects</a>
             <a href="#Testimonials" className='cursor-pointer hover:text-gray-500'>Testimonials</a>
             </ul>
             
             <button className='hidden md:block bg-white px-8 py-2 rounded-full'>Sign up</button>
        
             <img onClick={()=> setShowmm(true)} src={assets.menu_icon} className='md:hidden w-7 cursor-pointer' alt="" />
        </div>
        
        {/* -------mobile-menu-------- */}

        <div className={`md:hidden ${showmm ? 'fixed w-full' : 'h-0 w-0'} fixed top-0 right-0 bottom-0 w-full overflow-hidden bg-white transition-all`}>
             
             <div className='flex justify-end p-6 cursor-pointer'>
                  <img onClick={()=>setShowmm(false)} src={assets.cross_icon} className='w-6' alt="" />
             </div>
             <ul className='flex flex-col gap-2 mt-5 px-6 text-lg  font-medium items-center'>
             <a onClick={()=>setShowmm(false)} href="#Header" className='px-4 py-2 rounded-full inline-block'>Home</a>
             <a onClick={()=>setShowmm(false)} href="#About" className='px-4 py-2 rounded-full inline-block'>About</a>
             <a onClick={()=>setShowmm(false)} href="#Projects" className='px-4 py-2 rounded-full inline-block'>Projects</a>
             <a onClick={()=>setShowmm(false)} href="#Testimonials" className='px-4 py-2 rounded-full inline-block'>Testimonials</a>


             </ul>


        </div>
    </div>
  )
}

export default Navbar