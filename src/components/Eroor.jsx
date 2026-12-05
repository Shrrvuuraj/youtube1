
import React from "react";
import { Link } from "react-router";
import { CircleAlert, House } from "lucide-react";

const Error = () => {
  return (
    <section className="flex flex-1 min-w-0 items-center justify-center bg-gray-50 p-5">
      <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-xl border border-gray-100 text-center">

        <div className="bg-red-50 p-5 rounded-full inline-flex mb-6">
          <CircleAlert size={42} className="text-red-600" />
        </div>

        <h1 className="text-6xl font-bold text-gray-900 mb-3">
          404
        </h1>

        <h2 className="text-xl font-bold text-gray-800">
          Page Not Found
        </h2>

        <p className="text-gray-500 text-sm mt-3 mb-8">
          Oops! The page you're looking for doesn't exist
          or may have been moved.
        </p>

        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-xl transition-all"
        >
          <House size={18} />
          Back to Home
        </Link>

      </div>
    </section>
  );
};

export default Error;
