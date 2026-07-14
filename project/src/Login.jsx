import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const Login = () => {
    const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const loginSubmit = (data) => {
    localStorage.setItem("user", JSON.stringify(data));
    toast.success("Login is Successfully...");
    setTimeout(() => {
        navigate("/")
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
      <div className="relative z-10 w-full max-w-md p-8 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl">
        <h2 className="text-3xl font-bold text-center text-white mb-8">
          User Login
        </h2>

        <form onSubmit={handleSubmit(loginSubmit,onError)} className="space-y-5">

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

          {/* Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 py-3 font-semibold text-white hover:from-purple-500 hover:to-pink-500 transition-all duration-300 shadow-lg"
          >
            Login
          </button>
<div className="flex justify-between items-center text-sm">
  <Link
    to="/create"
    className="text-cyan-400 hover:text-cyan-300 transition"
  >
    Create account
  </Link>

  <Link
    to="/forget"
    className="text-cyan-400 hover:text-cyan-300 transition"
  >
    Forgot Password?
  </Link>
</div>
        </form>
      </div>
    </div>
  );
};

export default Login;