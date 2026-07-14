import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const CreateAccount = () => {
    const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const signupSubmit = (data) => {
    localStorage.setItem("user", JSON.stringify(data));
    toast.success("signup is Successfully...");
    setTimeout(() => {
        navigate("/login")
    }, 2000);
  };
const onError = () => {
toast.error("please fill all fields");
}
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center"
      style={{
        backgroundImage: "url('/log.png')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md p-8 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl mt-20">
        <h2 className="text-3xl font-bold text-center text-white mb-8">
          User Signup
        </h2>

        <form onSubmit={handleSubmit(signupSubmit,onError)} className="space-y-5">
            
            {/* username */}
          <div>
            <label className="block text-white mb-2">
              username
            </label>

            <input
              type="text"
              placeholder="Enter username"
              {...register("username", {
                required: "username is required",
              })}
              className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-gray-300 outline-none focus:border-cyan-400"
            />

            {errors.username && (
              <p className="text-red-300 mt-1 text-sm">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-white mb-2">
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
              <p className="text-red-300 mt-1 text-sm">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-white mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter Password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Minimum 6 characters",
                },
              })}
              className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-gray-300 outline-none focus:border-cyan-400"
            />

            {errors.password && (
              <p className="text-red-300 mt-1 text-sm">
                {errors.password.message}
              </p>
            )}
          </div>
          {/* Email */}
          <div>
            <label className="block text-white mb-2">
              Confirm Password
            </label>

            <input
              type="password"
              placeholder="Enter confirm password"
              {...register("confirmPassword", {
                required: "confirm password is required",
                validate : (value)=>value===watch("password") || "Passwords do not match",
              })}
              className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-gray-300 outline-none focus:border-cyan-400"
            />

            {errors.confirmPassword && (
              <p className="text-red-300 mt-1 text-sm">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
{/* mobile */}

          <div>
            <label className="block text-white mb-2">
              mobile no
            </label>

            <input
              type="text"
              placeholder="Enter mobile"
              {...register("mobile", {
                required: "mobile is required",
                pattern : {
                    value : /^[0-9]{10}$/,
                    message : "Enter vaild 10 digit mobile number",
                }
              })}
              className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-gray-300 outline-none focus:border-cyan-400"
            />

            {errors.mobile && (
              <p className="text-red-300 mt-1 text-sm">
                {errors.mobile.message}
              </p>
            )}
          </div>
          <div>
            <input type="checkbox" 
            {...register("terms",{
                required : "please accept terms & conditons",
            })}
            />
            <p className="text-white ml-2">I accept the Terms of use & <span className="underline text-blue-500">privacy Policy</span></p>
            {errors.terms && (
  <p className="text-red-300 text-sm">
    {errors.terms.message}
  </p>
)}
          </div>
          {/* Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 py-3 font-semibold text-white hover:from-purple-500 hover:to-pink-500 transition-all duration-300 shadow-lg"
          >
            Signup
          </button>

        </form>
      </div>
    </div>
  );
};

export default CreateAccount;