import React from "react";
const Button = ({ name }) => {
  return (
    <div className="inline-block">
      <button
        className="
          px-3 py-1 text-sm
          sm:px-4 sm:py-2 sm:text-base
          md:px-5 md:py-2.5 md:text-lg
          m-1 sm:m-2
          rounded-lg
          whitespace-nowrap
          bg-gray-100
          hover:bg-gray-200
          transition
        "
      >
        {name}
      </button>
    </div>
  );
};
export default Button;
