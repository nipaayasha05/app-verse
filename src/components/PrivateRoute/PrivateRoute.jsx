import React, { useContext } from "react";
import { valueContext } from "../../RootLayout/RootLayout";
import { Navigate } from "react-router";
import Loading from "../../pages/Loading/Loading";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(valueContext);

  if (loading) {
    return <Loading></Loading>;
  }
  if (!user || !user?.email) {
    return <Navigate to="/signin"></Navigate>;
  }
  console.log(children);
  return <div> {children}</div>;
};

export default PrivateRoute;
