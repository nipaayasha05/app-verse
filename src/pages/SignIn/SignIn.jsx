import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router";
import { auth } from "../../firebase/firebase.config";
import { valueContext } from "../../RootLayout/RootLayout";

const SignIn = () => {
  const { handleLogin } = useContext(valueContext);
  // console.log(contextValue);

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    // console.log(email, password);

    handleLogin(email, password)
      .then((userCredential) => {
        // Signed in
        const currentUser = userCredential.user;
        // console.log(currentUser);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorCode, errorMessage);
      });
  };
  return (
    <div className="flex justify-center min-h-screen items-center m-3">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl m-3">
        <h2 className="font-semibold text-2xl text-center py-5">
          Login your account
        </h2>
        <form onSubmit={handleSubmit} className="card-body">
          <fieldset className="fieldset">
            {/* email */}
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Email"
              required
            />
            {/* password */}
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input"
              placeholder="Password"
              required
            />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>

            {/* {error && <p className="text-red-400 text-xs">{error}</p>} */}

            <button type="submit" className="btn btn-neutral mt-4">
              Login
            </button>
            <p className="font-semibold text-center pt-5">
              Don’t Have An Account ?
              <Link className="text-secondary" to="/signup">
                Register
              </Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default SignIn;
