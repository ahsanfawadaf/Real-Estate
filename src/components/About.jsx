import React from 'react'
import { assets } from '../assets/assets'
import {motion} from "framer-motion"

const About = () => {
  return (
    <motion.div
       
       initial={{opacity:0 , x:100}}
       transition={{duration:1}}
       whileInView={{opacity:1 , x:0}}
       viewport={{once:false , amount:0.1}}
    
    
    
    
    
     className='flex flex-col items-center  justify-center w-full container mx-auto p-5 md:px-10 lg:px-32' id='About'>
    
        <h1 className='text-2xl sm:text-4xl font-bold mb-2'>About <span className='underline underline-offset-4 decoration-1 under font-light'>Our Brand</span></h1>
        <p className='text-gray-500 max-w-80 text-center  mb-8'>Passionate About Properties, Dedicated to Your Vision</p>

        <div className='flex flex-col items-center md:flex-row  md:items-start md:gap-20'>
            <img className='w-full sm:w-2/3 max-w-lg' src={assets.brand_img} alt="" />

            <div className='flex flex-col items-center md:items-start mt-10 text-gray-600'>

                <div className='grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28'>

                    <div >

                        <p className='text-4xl font-medium text-gray-800'>10+</p>
                        <p>Years of Experience</p>

                    </div>
                    <div >

                        <p className='text-4xl font-medium text-gray-800'>12+</p>
                        <p>Projects Completed</p>

                    </div>
                    <div >

                        <p className='text-4xl font-medium text-gray-800'>20+</p>
                        <p>Mn. Sq. Ft. Delivered</p>

                    </div>
                    <div >

                        <p className='text-4xl font-medium text-gray-800'>25+</p>
                        <p>Ongoing Projects</p>

                    </div>

                </div>

                <p className='my-10 max-w-lg'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                
                <button className='border bg-blue-600 rounded-md py-2 px-8 text-white'>Learn more</button>





            </div>

        </div>


    </motion.div>
  )
}

export default About