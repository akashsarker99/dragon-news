import Image from 'next/image';
import React from 'react';
import logo from '@/assets/logo.png'
import {format } from "date-fns";

const Header = () => {
    return (
        <div className='text-center space-y-2 py-5'>
            <Image src={logo} width={300} height={200} alt='logo' className='mx-auto'></Image>
            <h2>Journalism Without Fear or Favour</h2>
            <p>{format(new Date(), "EEEE, MMMM dd, YYY")}</p>
        </div>
    );
};

export default Header;