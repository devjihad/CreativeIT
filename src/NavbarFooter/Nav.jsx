import React from 'react';
import logo from '../assets/logo.png'
import { Link } from 'react-router';
import { IoMdBook } from "react-icons/io";

const Nav = () => {
    return (
        <div className='bg-pink-50 flex justify-between px-10 py-5 items-center font-serif  w-full'>
            <img src={logo} alt="" />
            <div className='flex gap-5 text-xl '>
                <Link to={"/"}>Home</Link>
                <Link to={"/about"}>About Us</Link>
                <Link to={"/success"}>Success Story</Link>
                <Link to={"frelancing"}>Freelancing</Link>
                <Link to={"/contact"}>Contact</Link>
            </div>
            <button className='bg-red-600 px-5 py-2 rounded-xl text-white'>
            Browse Course</button>
        </div>
    );
};

export default Nav;