import React from 'react';
import graphic from '../assets/graphic.png'
import web from '../assets/web.png'
import digital from '../assets/digital.png'
import threeD from '../assets/3d.png'
import film from '../assets/film.png'
import english from '../assets/english.png'
import diploma from '../assets/1year.png'
import cloud from '../assets/cloud.png'
import network from '../assets/network.png'
const Hero2 = () => {
    
    return (
        <div className='flex  gap-10 overflow-x-scroll px-8  my-10' id='hide' >

           <div className='h-[150px] w-[150px] bg-white flex flex-col gap-4 justify-center items-center rounded-2xl px-10 shadow-xl mb-16 shadow-zinc-400 hover:bg-slate-50 hover:shadow-lg'>
            <img src={graphic} alt="" height={'40px'} width={'40px'}/>
            <h1 className='font-semibold text-center'>Graphic & Multimidia</h1>
           </div>


           <div className='h-[150px] w-[150px] bg-white flex flex-col gap-4 justify-center items-center rounded-2xl px-10 shadow-xl mb-16 shadow-zinc-400 hover:bg-slate-50 hover:shadow-lg'>
            <img src={web} alt="" height={'40px'} width={'40px'}/>
            <h1 className='font-semibold text-center'>Web & Software</h1>
           </div>


           <div className='h-[150px] w-[150px] bg-white flex flex-col gap-4 justify-center items-center rounded-2xl px-10 shadow-xl mb-16 shadow-zinc-400 hover:bg-slate-50 hover:shadow-lg'>
            <img src={digital} alt="" height={'40px'} width={'40px'}/>
            <h1 className='font-semibold text-center'>Digital Marketing</h1>
           </div>


           <div className='h-[150px] w-[150px] bg-white flex flex-col gap-4 justify-center items-center rounded-2xl px-10 shadow-xl mb-16 shadow-zinc-400 hover:bg-slate-50 hover:shadow-lg'>
            <img src={threeD} alt="" height={'40px'} width={'40px'}/>
            <h1 className='font-semibold text-center'>3D Animation % Visualization</h1>
           </div>


           <div className='h-[150px] w-[150px] bg-white flex flex-col gap-4 justify-center items-center rounded-2xl px-10 shadow-xl mb-16 shadow-zinc-400 hover:bg-slate-50 hover:shadow-lg'>
            <img src={film} alt="" height={'40px'} width={'40px'}/>
            <h1 className='font-semibold text-center'>Film & Media</h1>
           </div>


           <div className='h-[150px] w-[150px] bg-white flex flex-col gap-4 justify-center items-center rounded-2xl px-10 shadow-xl mb-16 shadow-zinc-400 hover:bg-slate-50 hover:shadow-lg'>
            <img src={english} alt="" height={'40px'} width={'40px'}/>
            <h1 className='font-semibold text-center'>English Language</h1>
           </div>


           <div className='h-[150px] w-[150px] bg-white flex flex-col gap-4 justify-center items-center rounded-2xl px-10 shadow-xl mb-16 shadow-zinc-400 hover:bg-slate-50 hover:shadow-lg'>
            <img src={diploma} alt="" height={'40px'} width={'40px'}/>
            <h1 className='font-semibold text-center'>1Year Diploma Programs</h1>
           </div>


           <div className='h-[150px] w-[150px] bg-white flex flex-col gap-4 justify-center items-center rounded-2xl px-10 shadow-xl mb-16 shadow-zinc-400 hover:bg-slate-50 hover:shadow-lg'>
            <img src={cloud} alt="" height={'40px'} width={'40px'}/>
            <h1 className='font-semibold text-center '>Cloud Computing</h1>
           </div>


           <div className='h-[150px] w-[150px] bg-white flex flex-col gap-4 justify-center items-center rounded-2xl px-10 shadow-xl mb-16 shadow-zinc-400 hover:bg-slate-50 hover:shadow-lg'>
            <img src={network} alt="" height={'40px'} width={'40px'}/>
            <h1 className='font-semibold text-center'>Networking & Cybersecurity</h1>
           </div>
           
        </div>
    );
};

export default Hero2;