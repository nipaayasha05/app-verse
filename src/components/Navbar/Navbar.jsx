import React, { useContext } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { valueContext } from "../../RootLayout/RootLayout";
import logo from "../../assets/logo.png";

const Navbar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  // console.log(pathname);
  const { handleLogOut, user } = useContext(valueContext);
  return (
    <div className="navbar border-b border-gray-300  bg-base-100  text-black ">
      <div className="navbar  container mx-auto font-semibold">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    isActive ? "font-semibold text-red-400" : ""
                  }
                >
                  Apps
                </NavLink>
              </li>

              {user && (
                <li>
                  <NavLink
                    to="/profile"
                    className={({ isActive }) =>
                      isActive ? "font-semibold text-red-400" : ""
                    }
                  >
                    Profile
                  </NavLink>
                </li>
              )}

              <li>
                <NavLink
                  to="/category"
                  className={({ isActive }) =>
                    isActive ? "font-semibold text-red-400" : ""
                  }
                >
                  All Categories
                </NavLink>
              </li>
            </ul>
          </div>
          <div className="flex items-center gap-2">
            <img className="w-15 " src={logo} alt="" />
            <h3 className="text-3xl  hidden sm:block  font-bold">AppVerse</h3>
          </div>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "text-red-400 font-semibold" : ""
                }
              >
                Apps
              </NavLink>
            </li>

            {user && (
              <li>
                <NavLink
                  to="/profile"
                  className={({ isActive }) =>
                    isActive ? "font-semibold text-red-400" : ""
                  }
                >
                  Profile
                </NavLink>
              </li>
            )}
            <li>
              <NavLink
                to="/category"
                className={({ isActive }) =>
                  isActive ? "font-semibold text-red-400" : ""
                }
              >
                All Categories
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <div className="relative group">
            {user && (
              <img
                className={`w-13 rounded-full hover:${user.email} `}
                referrerPolicy="no-referrer"
                src={user.photoURL}
                alt=""
              />
            )}
            <p className="absolute -mt-2 -ml-15 invisible md:group-hover:visible">
              {user?.email}
            </p>
          </div>
          {user ? (
            ""
          ) : (
            <button
              onClick={() => navigate("/signup")}
              className={`self-center px-8 py-3 font-semibold rounded ${
                pathname == "/signup" ? "text-red-400" : ""
              }`}
            >
              Register
            </button>
          )}

          {user ? (
            <button
              onClick={handleLogOut}
              className={`self-center px-8 py-3 font-bold rounded`}
            >
              LogOut
            </button>
          ) : (
            <button
              onClick={() => navigate("/signin")}
              className={`self-center px-8 py-3 font-semibold rounded ${
                pathname == "/signin" ? "text-red-400" : ""
              }`}
            >
              LogIn
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
