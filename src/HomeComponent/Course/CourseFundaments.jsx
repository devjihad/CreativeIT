import React, { useEffect, useState } from 'react';
import ReactPlayer from 'react-player';
import { Link } from 'react-router';

const Successe = () => {
    const [users,setuser]= useState([])
    console.log(users)
    useEffect(()=>{
        fetch('https://creative-it-api.vercel.app/all-course')
        .then(res =>res.json())
        .then(data=> setuser(data))
        
    },[])
    return (
        <div className='grid grid-cols-3 max-w-5xl mx-auto '>
            {
                users?.map((user,i) =><div className=''  key={i}>
                
                <div className='w-[320px] h-[320px] mb-5 shadow-xl shadow-zinc-600 pb-10 rounded-xl'>
                    <img src={user.image} className='h-[180px] w-[320px] rounded-t-2xl' alt="" />
                    <h1 className='text-2xl font-serif pl-2'>{user.title}</h1>

                    <div className='flex justify-between mt-5 px-2'>
                        <Link to={`/${user._id}`} className='bg-gray-700 px-5 py-2 rounded-xl text-white hover:bg-black '>Details</Link>
                        <Link to={'/discount'} className='bg-gray-700 px-5 py-2 rounded-xl text-white hover:bg-black '>Get Discount</Link>
                       
                    </div>
                </div>
                
                 </div>)
            }
        </div>
    );
};

export default Successe;