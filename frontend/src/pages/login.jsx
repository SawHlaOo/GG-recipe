


import {useSate} from 'react';
import { useForm } from 'react-hook-form';
import { useLocation,useNavigate } from 'react-router';

{/* <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4"></div>
<div className="bg-white-400 w-full max-w-4xl p-8 rounded-2xl shadow-lg text-yellow-950 flex md:flex-row justify-around flex-col"></div> */}

export default function Login(){
   const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm()
    return(
        <div className='min-h-screen  bg-gray-100 flex items-center justify-center p-4 '>
       <div className='flex w-full max-w-4xl flex-col md:flex-row justify-center bg-white p-8 gap-6 rounded-3xl shadow-2xl'>
        <div className=''><img src="https://i.pinimg.com/1200x/9d/81/28/9d8128a877c80502ff4ca719edf4939d.jpg" alt="sigin" className='w-90 h-130 rounded-4xl shadow-2xl'/></div>
        <div className='rounded-3xl p-12 bg-white'>
              <div className='flex items-center flex-col'>
                <h1 className='mb-2 text-3xl text-bold text-gray-900'>SignIn</h1>
                <p className='text-gray-500'>If you free, I'm here</p>
              </div>
             
                <form className='flex flex-col gap-2 mt-12'>

                <div>
                <label className=" text-sm font-medium text-gray-700 mb-2 flex items-start ">Username</label>
                <input  {...register("Username", {
                          required: "First name is required",
                          minLength: { value: 2, message: "Min length is 2" },
                        })} className="w-full h-10 px-1 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"/>
                
                {errors.name && (<p className="text-red-500 text-sm flex items-start mt-1 transition-all duration-300">{errors.name}</p>)}
                </div>

                <div>
                    <label className=" text-sm font-medium text-gray-700 mb-2 flex items-start ">Password</label>
                    <input
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 8,
                      message: "Password must be at least 8 characters",
                    },
                    pattern: {
                      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
                      message:
                        "Password must contain uppercase, lowercase, number, and special character",
                    },
                  })}
                  type="password"
                  className="w-full h-10 px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
                {errors.password && (<p className="text-red-500 text-sm flex items-start mt-1 transition-all duration-300">{errors.password}</p>)}
                </div> 



              </form>
              <button type='submit ' className='w-full bg-amber-500 cursor-pointer mt-2 h-12 rounded-2xl font-semibold shadow-md' disabled={isSubmitting}>{isSubmitting ? 'Signing in...':'Sign in'}</button>
                   <div className="flex items-center gap-4 my-6">
                    <div className="flex-1 border-t border-gray-300"></div>
                    <span className="text-sm text-gray-400">OR</span>
                    <div className="flex-1 border-t border-gray-300"></div>
                   </div>
              <button type="button" className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-lg py-3 hover:bg-gray-50 transition">
                    <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5"/>
                    <span className="font-medium text-gray-700">
                      Continue with Goggle
                    </span>
              </button>



            

        </div>
       </div>
       </div>
    )}