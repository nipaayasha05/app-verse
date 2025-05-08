import React, { useContext, useEffect } from "react";
import { valueContext } from "../../RootLayout/RootLayout";
import { useLoaderData } from "react-router";
import Cat from "./Cat";

const Category = () => {
  const data = useLoaderData();
  console.log(data);
  useEffect(() => {
    document.title = "AppVerse || All Categories";
  }, []);
  const { user } = useContext(valueContext);
  // console.log(user);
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
