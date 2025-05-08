import React from "react";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router";

const Rating = ({ app }) => {
  const navigate = useNavigate();
  // console.log(app);
  return (
    <div
      onClick={() => navigate(`/appDetails/${app.id}`)}
      className="  px-1 rounded-xl  w-3/12 hover:bg-gray-200 mx-auto p-3 "
    >
      <div className="pb-2 ">
        <img
          className=" w-[350px] sm:w-[350px] md:w-[200px] rounded-4xl p-2 bg-gray-100 border-2 border-t-gray-200 border-l-gray-300 border-r-gray-500 border-b-gray-400"
          src={app.thumbnail}
          alt=""
        />
      </div>
      <p className="font-semibold  ">{app.name}</p>
      <div className="flex items-center gap-1 text-orange-400">
        {Array.from({ length: app.rating }).map((_, i) => (
          <FaStar key={i} />
        ))}
        <span className="ml-2 text-gray-500">{app.rating}</span>
      </div>
      <div className="flex flex-col sm:flex-row md:flex-row">
        <p>Downloads:</p>
        <p>{app.downloads}</p>
      </div>
    </div>
  );
};

export default Rating;
