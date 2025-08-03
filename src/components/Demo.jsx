import { useMemo, useState } from "react";
import { findPrime } from "../utils/helper";

const Demo = () => {
  const [text, setText] = useState(0);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  console.log("Rendering");
  //heavy operation
  const prime = useMemo(() => findPrime(text), [text]);
  return (
    <div
      className={`m-2 sm:m-4 p-2 sm:p-4 border border-black rounded-lg min-h-[24rem] 
        ${isDarkTheme ? "bg-amber-500 text-green-500" : ""}`}
    >
      <div className="mb-4">
        <button
          className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded transition"
          onClick={() => setIsDarkTheme(!isDarkTheme)}
        >
          Toggle
        </button>
      </div>
      <div className="mb-4">
        <input
          className="border border-black w-full sm:w-72 px-3 py-2 rounded text-sm sm:text-base"
          type="number"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <div>
        <h1 className="mt-4 font-bold text-lg sm:text-xl">
          nth Prime: {prime}
        </h1>
      </div>
    </div>
  );
};
export default Demo;
