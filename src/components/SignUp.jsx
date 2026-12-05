
import React from "react";
import { UserRoundPlus } from "lucide-react";
import { Link, useNavigate } from "react-router";

const SignUp = () => {
  const navigate = useNavigate();

  return (
    <section className="flex flex-1 min-w-0 items-center justify-center bg-gray-50 p-5">

      <form
        onSubmit={(event) => {
          event.preventDefault();
          navigate("/");
        }}
        className="w-full max-w-lg bg-white p-8 sm:p-10 rounded-2xl shadow-xl border border-gray-100"
      >

        {/* Heading */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-red-50 p-4 rounded-full mb-4">
            <UserRoundPlus size={32} className="text-red-600" />
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Create Account
          </h1>

          <p className="text-gray-500 mt-2 text-sm">
            Join us and start watching
          </p>
        </div>

        {/* First and Last Name */}
        <div className="grid grid-cols-2 gap-4 mb-5">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              First Name
            </label>
            <input
              type="text"
              placeholder="First name"
              autoComplete="given-name"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Last Name
            </label>
            <input
              type="text"
              placeholder="Last name"
              autoComplete="family-name"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
            />
          </div>

        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
          />
        </div>

        {/* Date of Birth and Gender */}
        <div className="grid grid-cols-2 gap-4 mb-5">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Date of Birth
            </label>

            <input
              type="date"
              autoComplete="bday"
              required
              className="w-full px-3 py-3 border border-gray-300 rounded-xl outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 text-gray-600"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Gender
            </label>

            <select
              required
              defaultValue=""
              className="w-full px-3 py-3 border border-gray-300 rounded-xl outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 text-gray-600 bg-white"
            >
              <option value="" disabled>Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
              <option value="prefer-not-to-say">Prefer not to say</option>
            </select>
          </div>

        </div>

        {/* Password */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Password
          </label>

          <input
            type="password"
            placeholder="Create a password"
            autoComplete="new-password"
            minLength={8}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
          />

          <p className="text-xs text-gray-400 mt-2">
            Use at least 8 characters.
          </p>
        </div>

        {/* Confirm Password */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Confirm Password
          </label>

          <input
            type="password"
            placeholder="Confirm your password"
            autoComplete="new-password"
            minLength={8}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
          />
        </div>

        {/* Terms */}
        <div className="flex items-start gap-3 mb-6">
          <input
            type="checkbox"
            required
            className="mt-1 accent-red-600"
          />

          <p className="text-sm text-gray-500">
            I agree to the{" "}
            <a href="#" className="text-red-600 hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-red-600 hover:underline">
              Privacy Policy
            </a>.
          </p>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white font-semibold py-3 rounded-xl transition-all shadow-md shadow-red-200"
        >
          Create Account
        </button>

        {/* Sign In */}
        <p className="text-center text-sm text-gray-500 mt-7">
          Already have an account?
          <Link to="/signin" className="text-red-600 font-semibold ml-1 hover:underline">
            Sign In
          </Link>
        </p>

      </form>
    </section>
  );
};

export default SignUp;
