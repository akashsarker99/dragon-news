"use client";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";

const LoginPage = () => {
    const {register, handleSubmit, formState: {errors}} = useForm();
  const handleLogin = async (datas) => {
       const {data, error} = await authClient.signIn.email({
              email: datas.email,
              password: datas.password,
              rememberMe: true,
              callbackURL: '/'
      
            })
            console.log({data, error})

            data? alert('Login Successful') : error? alert(`${error.message}`) :""
  };
const [isShow, setIsShow] = useState(false);
  return (
    <div className="flex justify-center items-center h-[80vh]">
      <form onSubmit={handleSubmit(handleLogin)}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <h2 className="text-center text-xl font-semibold mb-3">
            Login to your account
          </h2>

          <label className="label">Email</label>
          <input
            type="email"
            className="input"
            placeholder="Email"
            {...register("email", { required: "Email is required" })}
            />
            {
              errors.email && <p className="text-red-500">{errors.email.message}</p>
            }

          <label className="label">Password</label>
          <input
            type={isShow? 'text' : 'password'}
            className="input"
            placeholder="Password"
            {...register("password", { required: "Password is required" })}
          />
          <span onClick={() => setIsShow(!isShow)} className="cursor-pointer"><h2>Show Password</h2></span>
          {
              errors.password && <p className="text-red-500">{errors.password.message}</p>
            }

          <button className="btn btn-neutral mt-4">Login</button>
          <h2 className="text-center mt-2">
            Don't have any account?{" "}
            <Link className="text-blue-600" href={"/register"}>
              Register
            </Link>
          </h2>
        </fieldset>
      </form>
    </div>
  );
};

export default LoginPage;
LoginPage;
