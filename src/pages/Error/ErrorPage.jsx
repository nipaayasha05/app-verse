import React, { useEffect } from "react";
import error from "../../assets/error.png";
import { Link } from "react-router";

const ErrorPage = () => {
  useEffect(() => {
    document.title = "404||Not FOund";
  }, []);
  return (
    <div className="flex flex-col justify-center items-center">
      <img src={error} alt="" />
      <Link to="/">
        <button className="btn text-xl bg-gray-500 text-white">
          Back To Home
        </button>
      </Link>
    </div>
  );
};

export default ErrorPage;
