'use client'
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import userAvatar from "@/assets/user.png"
import Navlink from './Navlink';
import { authClient } from '@/lib/auth-client';
const Navbar = () => {
  const {data: session} = authClient.useSession();
  const user = session?.user;
  console.log(session, user)
    return (
        <div className='flex justify-between mt-6 container mx-auto'>
            <div></div>
           <ul className='flex gap-4 text-gray-600'>
             <li><Navlink href={'/'}>Home</Navlink></li>
             <li><Navlink href={'/about'}>About</Navlink></li>
             <li><Navlink href={'/career'}>Career</Navlink></li>
           </ul>

        {
          user? <div className='flex gap-2.5 items-center'>
        <h1>Hello, {user.name}</h1>
          <Image src={user.image || userAvatar} alt='userAvatar' width={40} height={40}></Image>
          <button onClick={async() => await authClient.signOut()} className='btn btn-primary'><Link href={'/login'}>Logout</Link></button>
        </div> :
        
        <button className='btn btn-primary'><Link href={'/login'}>Login</Link></button>
        }
        </div>
    );
};

export default Navbar;