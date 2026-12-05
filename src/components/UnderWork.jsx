
import React from "react";
import { Link } from "react-router";
import { Construction, ArrowLeft } from "lucide-react";

const UnderDevelopment = () => {
  return (
    <section className="flex flex-1 min-w-0 items-center justify-center bg-gray-50 p-5">

      <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-xl border border-gray-100 text-center">

        <div className="bg-amber-50 p-5 rounded-full inline-flex mb-6">
          <Construction size={42} className="text-amber-500" />
        </div>

        <span className="text-xs font-bold tracking-widest text-amber-600 uppercase">
          Work in Progress
        </span>

        <h1 className="text-3xl font-bold text-gray-900 mt-3">
          Something is Cooking!
        </h1>

        <p className="text-gray-500 text-sm mt-3 mb-8 leading-relaxed">
          We're working hard to bring you something amazing.
          This feature will be available soon. Stay tuned!
        </p>

        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 w-full bg-gray-900 hover:bg-gray-700 text-white font-semibold py-3 rounded-xl transition-all"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

      </div>
    </section>
  );
};

export default UnderDevelopment;
