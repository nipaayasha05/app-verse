import { createBrowserRouter } from "react-router";
import RootLayout from "../RootLayout/RootLayout";
// import Home from "../pages/Home/Home";
// import About from "../pages/Category/Category";
// import Blog from "../pages/Blog/Blog";
import SignIn from "../pages/SignIn/SignIn";
import SignUp from "../pages/SignUp/SignUp";
import Profile from "../pages/Profile/Profile";
import Apps from "../pages/Apps/Apps";
import AppDetails from "../pages/Apps/AppDetails";
import PrivateRoute from "../components/PrivateRoute/PrivateRoute";
import Loading from "../pages/Loading/Loading";
import ErrorPage from "../pages/Error/ErrorPage";
import Category from "../pages/Category/Category";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    // errorElement: <ErrorPage></ErrorPage>,
    children: [
      // {
      //   path: "/",
      //   element: <Home></Home>,
      // },
      {
        path: "/category",
        element: (
          <PrivateRoute>
            <Category></Category>
          </PrivateRoute>
        ),
        loader: () => fetch("/category.json"),
        hydrateFallbackElement: <Loading></Loading>,
      },
      // {
      //   path: "/blog",
      //   element: <Blog></Blog>,
      // },
      {
        path: "/signin",
        element: <SignIn></SignIn>,
        hydrateFallbackElement: <Loading></Loading>,
      },
      {
        path: "/signup",
        element: <SignUp></SignUp>,
        hydrateFallbackElement: <Loading></Loading>,
      },
      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <Profile></Profile>
          </PrivateRoute>
        ),
        hydrateFallbackElement: <Loading></Loading>,
      },
      {
        path: "/",
        element: <Apps></Apps>,
        loader: () => fetch("/data.json"),
        hydrateFallbackElement: <Loading></Loading>,
      },
      {
        path: "/appDetails/:id",
        element: (
          <PrivateRoute>
            <AppDetails></AppDetails>
          </PrivateRoute>
        ),
        loader: () => fetch("/data.json"),
        hydrateFallbackElement: <Loading></Loading>,
      },
      // {
      //   path: "*",
      //   element: <ErrorPage></ErrorPage>,
      // },
    ],
  },
  {
    path: "/*",
    element: <ErrorPage></ErrorPage>,
  },
]);
