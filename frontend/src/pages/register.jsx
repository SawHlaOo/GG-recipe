
import { useForm } from "react-hook-form"

export default function Register() {
   const {
    register,
    handleSubmit,
    formState:{errors,isSubmitting}}=useForm();
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white-400 w-full max-w-4xl p-8 rounded-2xl shadow-lg text-yellow-950 flex md:flex-row justify-around flex-col">
          <img className="md:w-90 md:h-130 rounded-4xl shadow-2xl w-full h-140 object-cover" src="https://i.pinimg.com/736x/38/bc/95/38bc95975c32a558cb173c4cfb9579c2.jpg"/>

          <div className="p-12 rounded-3xl ">
             <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900">
                Create a account
              </h1>
              <p className="text-gray-500 mt-2 mb-2">
                Join us today! Create your account
              </p>

                <form onSubmit={handleSubmit(console.log)}>
               <div>
                <label className=" text-sm font-medium text-gray-700 mb-2 flex items-start ">Username</label>
                <input  {...register("Username", {
                          required: "username is required",
                          minLength: { value: 2, message: "Min length is 2" },
                        })} className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"/>
                
                {errors.name && (<p className="text-red-500 text-sm flex items-start mt-1 transition-all duration-300">{errors.name}</p>)}
                
               </div>

               <div>
                <label className=" text-sm font-medium text-gray-700 mb-2 flex items-start">Email</label>
                <input   {...register("email", { required: "Email is required",pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },})}className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2  focus:ring-amber-500 focus:border-amber-500"/>
                {errors.email && (<p className="text-red-500 text-sm flex items-start mt-1 transition-all duration-300">{errors.email}</p>)}
               </div>

               <div>
                <label className="text-sm font-medium text-gray-700 mb-2 flex items-start">Password</label>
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
                {errors.password && (<p className="text-red-500 text-sm flex items-start mt-1 transition-all duration-300">{errors.password}</p>)}
               </div>


               <button type="submit" className="w-full  rounded p-2 mt-4 bg-amber-500 shadow-md cursor-pointer font-semibold hover:bg-amber-550 active:scale-95 transition duration-300" disabled={isSubmitting}>{isSubmitting ? 'Creating...':'Create account'}</button>
               </form>


                <div className="flex items-center gap-4 my-6">
                    <div className="flex-1 border-t border-gray-300"></div>
                    <span className="text-sm text-gray-400">OR</span>
                    <div className="flex-1 border-t border-gray-300"></div>
               </div>

              <button type="button" className="w-full flex items-center justify-center gap-3 border boder-gray-300 rounded-lg py-3 hover:bg-gray-50 transition">
                    <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5"/>
                    <span className="font-medium text-gray-700">
                      Continue with Goggle
                    </span>
              </button>


               <div className="flex items-start gap-2 text-sm text-gray-600">
                <p className="text-center text-sm text-gray-500 mt-6">
                  Already have an account?{" "}
                  <a className="text-blue-600 font-semibold hover;underline">Sign in</a>
                </p>
               </div>

             </div>


          </div>
      </div>

    </div>
  )
}