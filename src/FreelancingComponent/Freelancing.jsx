import React from 'react';
import { toast, ToastContainer } from 'react-toastify';

const Freelancing = () => {
    const getdata =(e)=>{
        e.preventDefault()
        const main =e.target
        const title=main.title.value
        const details=main.details.value
        const overview =main.overview.value
        const mainImage=main.mainImage.value
        const mainvideo=main.mainVideo.value
        const successImage=main.successImage.value
        const successVideo=main.successVideo.value

        // console.log(title,details,overview,mainImage,mainvideo,successImage,successVideo)

        const alldata ={
            title,
            details,
            overview,
            mainImage,
            mainvideo,
            successImage,
            successVideo
        }
        // console.log(alldata)
    
        fetch('http://localhost:5000/demo',{
            method:'POST',
            headers:{
                'content-type' : 'application/json'
            },
            body:JSON.stringify(alldata)
       
        })
        .then((res)=> res.json())
        .then((data)=>{
            if(data){
                toast('Course add successfully')
            }
        })
        
    }
    return (
        
           <div className='flex  items-center text-center h-[700px] font-serif' >
            <div className=' gap-3 w-full  '>
                <h1 className='text-3xl text-center py-8'>Add New Course</h1>
                <form onSubmit={getdata} className='flex flex-col justify-center items-center gap-2 w-[700px] bg-slate-600  mx-auto py-10 rounded-xl shadow-2xl shadow-gray-800'>
                <input type="text" name='title' placeholder='Enter title' className='border-2 border-gray-900 px-5 py-2 w-[450px] text-xl rounded-xl '/>
                <input type="text" name='details' placeholder='Details' className='border-2 border-gray-900 px-5 py-2 w-[450px] text-xl rounded-xl '/>
                <input type="text" name='overview' placeholder='Overview' className='border-2 border-gray-900 px-5 py-2 w-[450px] text-xl rounded-xl'/>
                <input type="text" name='mainImage' placeholder='Image Url' className='border-2 border-gray-900 px-5 py-2 w-[450px] text-xl rounded-xl'/>
                <input type="text" name='mainVideo' placeholder='Promotional video link' className='border-2 border-gray-900 px-5 py-2 w-[450px] text-xl rounded-xl'/>
                <input type="text" name='successImage' placeholder=' Success Thumbnail' className='border-2 border-gray-900 px-5 py-2 w-[450px] text-xl rounded-xl'/>
                <input type="text" name='successVideo' placeholder='Success video link' className='border-2 border-gray-900 px-5 py-2 w-[450px] text-xl rounded-xl'/>
                <button className='bg-red-600 px-5 py-2 rounded-xl text-white'>Submit</button>
                </form>
                <ToastContainer/>
            </div>

           </div>
        
    );
};

export default Freelancing;