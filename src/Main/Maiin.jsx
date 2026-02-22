import React from 'react';
import Nav from '../NavbarFooter/Nav';
import { Outlet } from 'react-router';
import Footer from '../NavbarFooter/Footer';

const Maiin = () => {
    return (
        <div className=''>
            <Nav/>
            <Outlet/>
            <Footer/>
        </div>
    );
};

export default Maiin;