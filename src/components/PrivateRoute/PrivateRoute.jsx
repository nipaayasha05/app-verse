import React, { useContext } from "react";
import { valueContext } from "../../RootLayout/RootLayout";
import { Navigate } from "react-router";

const PrivateRoute = ({ children }) => {
  const { user } = useContext(valueContext);
  if (!user || !user?.email) {
    return <Navigate to="/signin"></Navigate>;
  }
  console.log(children);
  return <div> {children}</div>;
};

export default PrivateRoute;
