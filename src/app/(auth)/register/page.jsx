"use client";
import { authClient } from "@/lib/auth-client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";

const RegisterPage = () => {
    const {register, handleSubmit, formState: {errors}} = useForm();
  const handleRegister = async (datas) => {
      const {data, error} = await authClient.signUp.email({
        name: datas.name,
        email: datas.email,
        password: datas.password,
        image: datas.photo,
        callbackURL: '/'

      })
      console.log({data, error})
      data? alert('Registration Successful') : error? alert(`${error.message}`) :""
  };
const [isShow, setIsShow] = useState(false);

  console.log(errors)
  return (
    <div className="flex justify-center items-center h-[100vh]">
      <form onSubmit={handleSubmit(handleRegister)}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <h2 className="text-center text-xl font-semibold mb-3">
            Register a account
          </h2>

          <label className="label">Your Name</label>
          <input
            type="text"
            className="input"
            placeholder="Your name"
            {...register("name", { required: "This field is required" })}
            />
            {
              errors.email && <p className="text-red-500">{errors.name.message}</p>
            }
          <label className="label">Photo Url</label>
          <input
            type="text"
            className="input"
            placeholder="Photo url"
            {...register("photo", { required: "This field is required" })}
            />
            {
              errors.email && <p className="text-red-500">{errors.photo.message}</p>
            }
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

          <button className="btn btn-neutral mt-4">Register</button>
         
        </fieldset>
      </form>
    </div>
  );
};

export default RegisterPage
