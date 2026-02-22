import React from 'react';
import logo from '../assets/images.png'
import { RiInstagramFill } from "react-icons/ri";
import { FaLinkedin } from "react-icons/fa6";
import { RiYoutubeFill } from "react-icons/ri";
import { FaFacebook } from "react-icons/fa";
const Footer3 = () => {
    return (
       <div>
        <hr  className=''/>
         <div className='flex justify-between px-10 py-10 items-center'>
            <img src={logo} alt="" height={'80px'} width={'200px'} />
            <div>
                <h1>
                Copyright © 2024 Creative IT Institute. All right reserved | <br />e-TIN: 570007703094, TL: TRAD/DSCC/228155/2019
                </h1>
            </div>

            <div className='flex items-center gap-2'>
            <a href="" className='text-2xl border-2 rounded-full p-1 border-gray-500'><RiInstagramFill/></a>
            <a href="" className='text-2xl border-2 rounded-full p-1 border-gray-500'><FaFacebook/></a>
            <a href="" className='text-2xl border-2 rounded-full p-1 border-gray-500'><RiYoutubeFill/></a>
            <a href="" className='text-2xl border-2 rounded-full p-1 border-gray-500'><FaLinkedin/></a>
            </div>
        </div>
       </div>
    );
};

export default Footer3;