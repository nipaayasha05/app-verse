import React from "react";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router";

const Popular = ({ app }) => {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/appDetails/${app.id}`)}
      className="container rounded-xl hover:bg-gray-200 w-3/12 mx-auto p-2"
    >
      <div className="pb-2 ">
        <img
          className="w-[350px] sm:w-[350px] md:w-[200px] border-2 border-t-red-200 border-l-amber-300 border-r-gray-300 border-b-red-200 rounded-4xl p-2 bg-gray-100 "
          src={app.thumbnail}
          alt=""
        />
      </div>
      <p className="font-semibold">{app.name}</p>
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

export default Popular;
