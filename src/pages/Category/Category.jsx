import React, { useEffect } from "react";

import { useLoaderData } from "react-router";
import Cat from "./Cat";

const Category = () => {
  const data = useLoaderData();

  useEffect(() => {
    document.title = "AppVerse || All Categories";
  }, []);

  return (
    <div>
      {" "}
      {data.map((cat) => (
        <Cat key={cat.id} cat={cat}></Cat>
      ))}
    </div>
  );
};

export default Category;
