'use client'
import { authClient } from '@/lib/auth-client';
import React from 'react';
import { FaGithub, FaGoogle } from "react-icons/fa";
const RightSidebar = () => {
    const handldeGoogleLogin = async ()=>{
         const data = await authClient.signIn.social({
         provider: "google",
  });
    }
    const handldeGithubLogin = async ()=>{
         const data = await authClient.signIn.social({
         provider: "github",
  });
    }
    return (
        <div>
            <h2 className='font-bold mb-2'>Login With</h2>
           <div className='flex flex-col gap-3'>
             <button onClick={handldeGoogleLogin} className=' btn border border-blue-500 text-blue-500'><FaGoogle /> Login with Google</button>
             <button onClick={handldeGithubLogin} className=' btn border border-black'><FaGithub />Login with Github</button>
           </div>
        </div>
    );
};

export default RightSidebar;