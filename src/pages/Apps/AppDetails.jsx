import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { useLoaderData, useParams } from "react-router";
import { GoDotFill } from "react-icons/go";
import Slider from "./slider";
import Rating from "../Review/Rating";
import Comment from "../Review/Comment";

const AppDetails = () => {
  const data = useLoaderData();

  const { id } = useParams();

  const [install, setInstall] = useState(false);

  const singleApp = data.find((app) => app.id == id);

  const handleInstall = () => {
    setInstall(!install);
  };
  const {
    name,
    developer,
    thumbnail,
    banner,
    downloads,
    category,
    rating,
    description,
    features,
    reviews,
  } = singleApp;

  useEffect(() => {
    document.title = "AppVerse || Apps-Details";
  }, []);
  return (
    <div className="container    mx-auto py-10">
      {" "}
      <div className="mx-auto space-y-2  w-11/12 ">
        <img className="w-full rounded-xl" src={banner} alt="" />
        <div className="flex justify-between items-center">
          <div className=" flex gap-2 flex-col sm:flex-col md:flex-row items-center justify-start">
            <img className="w-24" src={thumbnail} alt="" />
            <div className="">
              <p className="text-xl text-gray-700 font-bold">{name}</p>
              <div className="flex items-center gap-1 text-orange-400">
                {Array.from({ length: rating }).map((_, i) => (
                  <FaStar key={i} />
                ))}
                <span className="ml-2 text-gray-500 font-semibold">
                  {rating}
                </span>
              </div>
            </div>
          </div>
          <div>
            <button
              onClick={handleInstall}
              className="btn text-xl bg-gray-500 text-white"
            >
              {install ? "Uninstall" : "Install"}
            </button>
          </div>
        </div>

        <p className="text-xl   text-gray-600">{description}</p>
        <p>
          <span className="text-xl font-bold text-gray-700">Developer :</span>{" "}
          <span className="text-xl text-gray-600"> {developer}</span>
        </p>
        <p>
          <span className="text-xl font-bold text-gray-700">Downloads :</span>{" "}
          <span className="text-xl text-gray-600"> {downloads}</span>
        </p>
        <p>
          <span className="text-xl font-bold text-gray-700">Category :</span>{" "}
          <span className="text-xl text-gray-600"> {category}</span>
        </p>
        <div className="text-xl flex">
          {" "}
          <span className="text-xl font-bold text-gray-700">Features:</span>
          <div>
            {features.map((feature, index) => (
              <p
                key={index}
                className="flex items-center text-xl text-gray-600"
              >
                {" "}
                <GoDotFill />
                {feature}
              </p>
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <span className="text-xl font-bold text-gray-700">Reviews:</span>{" "}
          <div className=" ">
            <img
              className=" "
              src={`https://img.icons8.com/?size=40&id=7Ffvtg1xmgaV&format=png`}
              alt=""
            />
            <div className=" space-y-2 ">
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="flex text-xl py-1 text-gray-600 flex-col flex-start"
                >
                  {" "}
                  {review.user}
                  <div className="flex">
                    {Array.from({ length: rating }).map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                  {review.comment}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className=" text-start w-3/12">
          <p className="text-xl font-bold text-gray-700">Review Section</p>

          <Rating></Rating>
          <Comment></Comment>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;
