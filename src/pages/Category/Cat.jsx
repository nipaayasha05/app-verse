import React from "react";

const Cat = ({ cat }) => {
  console.log(cat);
  return (
    <div className="  mt-8 mb-8 flex flex-col justify-center items-center ">
      <button className=" py-8 btn mx-auto text-xl w-6/12 sm:w-4/12 md:w-3/12 bg-gray-500 text-white">
        {cat.name}
      </button>
    </div>
  );
};

export default Cat;
