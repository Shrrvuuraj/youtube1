
import React from "react";
import { Link } from "react-router";

const Bars = ({ icon, text, isSideBarOpen, to }) => {
  const content = (
    <>
      <span className="shrink-0 [&>svg]:w-6 [&>svg]:h-6">
        {icon}
      </span>

      <span
        className={`
          whitespace-nowrap overflow-hidden
          transition-all duration-200 ease-in-out
          ${isSideBarOpen ? "opacity-100 max-w-40" : "opacity-0 max-w-0"}
        `}
      >
        {text}
      </span>
    </>
  );

  const className = `
    flex items-center shrink-0
    rounded-xl px-3 py-3
    cursor-pointer
    transition-colors duration-200
    hover:bg-gray-100
    ${isSideBarOpen ? "justify-start gap-5" : "justify-center"}
  `;

  return to ? (
    <Link to={to} className={className}>
      {content}
    </Link>
  ) : (
    <div className={className}>
      {content}
    </div>
  );
};
export default Bars;
