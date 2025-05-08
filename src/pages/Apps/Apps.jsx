import React, { useEffect, useState } from "react";
import { useLoaderData, useNavigate } from "react-router";
import Rating from "./Rating";
import Education from "./Education";
import Productivity from "./Productivity";
import Health from "./Health";
import Slider from "./slider";
import Popular from "./popular";

const Apps = () => {
  const data = useLoaderData();
  // console.log(data);
  const [category, setCategory] = useState([]);
  const [categoryE, setCategoryE] = useState([]);
  const [categoryH, setCategoryH] = useState([]);
  const [categoryP, setCategoryP] = useState([]);
  const [categoryPopular, setCategoryPopular] = useState([]);
  useEffect(() => {
    const ratingApps = data.filter((app) => app.rating == 5);
    const educationApps = data.filter((app) => app.category == "Education");
    const productivityApps = data.filter(
      (app) => app.category == "Productivity"
    );
    const healthApps = data.filter((app) => app.category == "Health");
    const popularApps = data.filter((app) => app.category == "Popular");
    setCategory(ratingApps);
    setCategoryE(educationApps);
    setCategoryP(productivityApps);
    setCategoryH(healthApps);
    setCategoryPopular(popularApps);

    // console.log(educationApps);
    // console.log(productivityApps);
    // console.log(healthApps);
    // console.log(popularApps);
  }, [data]);

  useEffect(() => {
    document.title = "APPVerse || Home";
  }, []);

  return (
    <div className="container mx-auto space-y-8 py-10">
      <Slider></Slider>
      <h3 className="text-2xl  font-bold px-3 ">Trending Apps</h3>
      <div className="flex gap-5 ">
        {category.map((app) => (
          <Rating app={app} key={app.id}></Rating>
        ))}
      </div>

      <h3 className="text-2xl font-bold px-3">Educational Apps</h3>
      <div className="flex gap-5  ">
        {categoryE.map((app) => (
          <Education app={app} key={app.id}></Education>
        ))}
      </div>

      <h3 className="text-2xl font-bold px-3">Productivity Apps</h3>
      <div className="flex gap-5  ">
        {categoryP.map((app) => (
          <Productivity app={app} key={app.id}></Productivity>
        ))}
      </div>

      <h3 className="text-2xl font-bold px-3">Healthcare Apps</h3>
      <div className="flex gap-5  ">
        {categoryH.map((app) => (
          <Health app={app} key={app.id}></Health>
        ))}
      </div>

      <h3 className="text-2xl font-bold px-3">Popular Apps</h3>
      <div className="flex gap-5  ">
        {categoryPopular.map((app) => (
          <Popular app={app} key={app.id}></Popular>
        ))}
      </div>
    </div>
  );
};

export default Apps;
