import React from "react";
import Button from "./Button";
const items = [
  "All",
  "Gaming",
  "Songs",
  "Cooking",
  "Live",
  "Soccer",
  "Cartoons",
  "Cricket",
  "Valentines",
  "Horror Movies",
  "Serials",
  "Home Decor",
];
const ButtonList = () => {
  return (
    <div className=" w-full overflow-x-auto object-fill">
      <div
        className="
          flex
          gap-2
          px-2 py-2
          sm:px-4 sm:py-3
          md:px-6 md:py-4
          overflow-x-auto
          scrollbar-hide
        "
      >
        {items.map((item, i) => (
          <Button key={item} name={item} />
        ))}
      </div>
    </div>
  );
};
export default ButtonList;
