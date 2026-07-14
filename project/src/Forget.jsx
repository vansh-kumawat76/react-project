import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const Forget = () => {
    const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();



  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center"
      style={{
        backgroundImage: "url('/forget.png')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md p-8 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl mt-20">
        <h2 className="text-3xl font-bold text-center text-black mb-8">
          User Forget Password
        </h2>

        <form onSubmit={handleSubmit()} className="space-y-5">
            
          {/* Email */}
          <div>
            <label className="block text-black mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter Email"
              {...register("email", {
                required: "Email is required",
              })}
              className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-gray-300 outline-none focus:border-cyan-400"
            />

            {errors.email && (
              <p className="text-red-500 mt-1 text-sm">
                {errors.email.message}
              </p>
            )}
          </div>
          {/* Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 py-3 font-semibold text-white hover:from-purple-500 hover:to-pink-500 transition-all duration-300 shadow-lg"
          >
            Get OTP
          </button>

        </form>
      </div>
    </div>
  );
};

export default Forget;