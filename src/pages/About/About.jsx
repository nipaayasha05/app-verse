import React, { useContext, useEffect } from "react";
import { valueContext } from "../../RootLayout/RootLayout";

const About = () => {
  useEffect(() => {
    document.title = "About";
  }, []);
  const { user } = useContext(valueContext);
  // console.log(user);
  return <div>I am about</div>;
};

export default About;
