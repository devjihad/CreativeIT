import React from 'react';
import bkash from "../assets/Bkash-Logo.png"
import nagad from "../assets/Nagad-Logo.wine.png"
import rocket from "../assets/downlord.png"
import ssl from "../assets/sslcommerz.avif"

const Footer2 = () => {
    return (
       <div className=''>

        <h1 className='text-center text-2xl font-semibold py-10'>Our Payment Marchent</h1>

        <div className='grid grid-cols-4 gap-10 px-10'>
            <div className='bg-slate-50 flex flex-col items-center rounded-lg shadow-xl'>
            <img src={bkash} height={'100px'} width={'150px'} className='' alt="" />
            <h1 className='text-xl '>01838460622</h1>
            <h1 className='text-xl'>01719388711</h1>
            </div>

            <div className='bg-slate-50 flex flex-col items-center rounded-lg shadow-xl'>
            <img src={nagad} height={'80px'} width={'150px'} alt="" />
            <h1 className='text-xl'>01977068899</h1>
            </div>

            <div className='bg-slate-50 flex flex-col items-center rounded-lg shadow-xl'>
            <img src={rocket} height={'80px'} width={'150px'} alt="" />
            <h1 className='text-xl'>01306561609</h1>
            </div>
            <div className='bg-slate-50 flex flex-col items-center rounded-lg shadow-xl'>
            <img src={ssl} height={'80px'} width={'150px'} alt="" />
            <h1 className='text-xl'>SSLCOMMERZ</h1>
            </div>
        </div>
       </div>
    );
};

export default Footer2;