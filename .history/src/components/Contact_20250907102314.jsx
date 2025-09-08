import React from 'react'
import {motion} from "framer-motion"

const Contact = () => {

    const showToastMessage = () => {
    toast.success("This is a success message!"); 
  };

    const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "2dbc1c52-0f3a-4b9c-ac21-ff6543e590f6");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("y");
      toast.success("Form Submitted Successfully")
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult();
      toast.error(data.message)
    }
  };



















  return (
    <motion.div 
    
    initial={{opacity:0 , x:-200}}
       transition={{duration:1}}
       whileInView={{opacity:1 , x:0}}
       viewport={{once:true}}
      
    
    
    
    
    className='w-full container mx-auto py-20 lg:px-32 px-6 overflow-hidden' id='Contact'>

          
         <h1 className='text-2xl sm:text-4xl font-bold text-center mb-2'>Contact<span className='underline underline-offset-4 decoration-1 under font-light'>With Us</span></h1>
         <p className='text-gray-500 max-w-80 text-center mx-auto  mb-8'>Ready to Make a Move? Let’s Build Your Future Together</p>
        
        <form onSubmit={onSubmit} className='max-w-2xl mx-auto pt-8 text-gray-600 items-center'>

              <div className='flex flex-wrap  '>
                   
                  <div className=' w-full md:w-1/2 text-left'>
                    Your Name
                    <input name='Name' className='w-full border  border-gray-500 rounded px-4 py-3 mt-2' type="text" placeholder='Your Name' required />
                  </div>

                  <div className=' w-full md:w-1/2 text-left'>
                    Your Email
                    <input name='Email' className='w-full rounded border border-gray-500 px-4 py-3 mt-2 md:pl-4' type="email" placeholder='Your Email' required />
                  </div>

              </div> 
              
              <div className='my-6 text-left'>
                  Message

                   <textarea className='w-full border border-gray-500 rounded px-4 py-3 h-48 mt-2' name="Message" placeholder='Message' ></textarea>


              </div>

              
              <div className='flex justify-center'><button onClick={showToastMessage}  className='mb-10 px-12  py-2 text-white rounded bg-blue-600'>{result ? result : "send Message"}</button></div>

        {/* web3forms to make it functional */}
        
        
        
        </form>
          





    </motion.div.div>
  )
}

export default Contact