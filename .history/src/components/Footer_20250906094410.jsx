import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden' id='Footer'>
        <div className='container flex flex-col md:flex-row justify-between mx-auto items-start'>
             
             <div className='w-full md:w-1/3 mb-10 md:mb-0'>
                
                <img src={assets.logo_dark} alt="" />
                <p className='mt-4 text-gray-400'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text.</p>
            
             </div>
             
             <div className='w-full md:w-1/5 mb-8 md:mb-0'>
                  
                  <h3 className='text-white text-lg font-bold mb-4'>Company</h3>
                  <ul className='flex flex-col gap-2 text-gray-400'>
                      
                      <a href="Home" className='hover:text-white'>Home</a>
                      <a href="About" className='hover:text-white'>About us</a>
                      <a href="Contact" className='hover:text-white'>Contact us</a>
                      <a href="Home" className='hover:text-white'>Privacy policy</a>



                  </ul>

             </div>
             <div className='w-full md:w-1/3'>
                  
                  <h3 className='text-white text-lg font-bold mb-4'>Subscribe to our newsletter</h3>
                  <p className='text-gray-400 mb-4 max-w-80'>The latest news, articles, and resources, sent to your inbox weekly.</p>
                  <div className='flex gap-2'>

                        <input type="email" placeholder="Enter your Email here" className='p-2 bg-gray-800 text-gray-400 border border-gray-700 rounded w-full md:w-auto focus:outline-none ' />
                        <button className='px-4 py-2 rounded bg-blue-500 text-white'>Subscribe</button>
                  </div>
             </div>


        </div>

        <div class name {
            constructor(parameters) {
                
            }
        }>
        
                Copyright 2024 © GreatStack. All Right Reserved
            

        </div>
    </div>
  )
}

export default Footer