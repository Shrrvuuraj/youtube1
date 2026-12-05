
import React from "react";
import { CircleUserRound } from "lucide-react";
import { Link, useNavigate } from "react-router";

const SignIn = () => {
  const navigate = useNavigate();

  return (
    <section className="flex flex-1 min-w-0 items-center justify-center bg-gray-50 p-5">

      <form
        onSubmit={(event) => {
          event.preventDefault();
          navigate("/");
        }}
        className="w-full max-w-md bg-white p-8 sm:p-10 rounded-2xl shadow-xl border border-gray-100"
      >

        {/* Heading */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-red-50 p-4 rounded-full mb-4">
            <CircleUserRound size={32} className="text-red-600" />
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back!
          </h1>

          <p className="text-gray-500 mt-2 text-sm">
            Sign in to continue watching
          </p>
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
          />
        </div>

        {/* Forgot Password */}
        <div className="flex justify-end mb-6">
          <a href="#" className="text-sm text-red-600 font-medium hover:text-red-700">
            Forgot password?
          </a>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white font-semibold py-3 rounded-xl transition-all shadow-md shadow-red-200"
        >
          Sign In
        </button>

        {/* Sign Up */}
        <p className="text-center text-sm text-gray-500 mt-7">
          Don't have an account?
          <Link to="/signup" className="text-red-600 font-semibold ml-1 hover:underline">
            Sign up
          </Link>
        </p>

      </form>
    </section>
  );
};

export default SignIn;
