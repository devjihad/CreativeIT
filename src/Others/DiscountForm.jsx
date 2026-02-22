import React from 'react';

const DiscountForm = () => {
    return (
         <div className='flex  items-center text-center h-[700px] font-serif' >
            <div className=' gap-3 w-full  '>
                <h1 className='text-3xl text-center py-8'>Give your details </h1>
                <form  className='flex flex-col justify-center items-center gap-2 w-[700px] bg-slate-600  mx-auto py-10 rounded-xl shadow-2xl shadow-gray-800'>  
                <input type="text" name='Name' placeholder='Enter your name' className='border-2 border-gray-900 px-5 py-2 w-[450px] text-xl rounded-xl '/>
                <input type="text" name='Age' placeholder='Enter your age' className='border-2 border-gray-900 px-5 py-2 w-[450px] text-xl rounded-xl '/>
                <input type="email" name='Email' placeholder='Enter your email' className='border-2 border-gray-900 px-5 py-2 w-[450px] text-xl rounded-xl'/>
                <input type="text" name='Image' placeholder='Image Url' className='border-2 border-gray-900 px-5 py-2 w-[450px] text-xl rounded-xl'/>
                <input type="text" name='Education' placeholder='Educational qualificaton' className='border-2 border-gray-900 px-5 py-2 w-[450px] text-xl rounded-xl'/>
                <input type="text" name='Address' placeholder=' Enter your Address' className='border-2 border-gray-900 px-5 py-2 w-[450px] text-xl rounded-xl'/>
                <button className='bg-red-600 px-5 py-2 rounded-xl text-white'>Submit</button>
                </form>
                
            </div>

           </div>
    );
};

export default DiscountForm;