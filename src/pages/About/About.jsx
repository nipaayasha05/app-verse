import React, { useContext } from "react";
import { valueContext } from "../../RootLayout/RootLayout";

const About = () => {
  const { user } = useContext(valueContext);
  // console.log(user);
  return <div>I am about</div>;
};

export default About;
