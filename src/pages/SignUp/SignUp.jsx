import React, { useContext } from "react";
import { NavLink } from "react-router";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/firebase.config";
import { valueContext } from "../../RootLayout/RootLayout";

const SignUp = () => {
  const { handleSignup } = useContext(valueContext);
  // console.log(handleSignup);
  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log(e.target.fullname.value);
    const fullname = e.target.fullname.value;
    const email = e.target.email.value;
    const photo = e.target.photo.value;
    const password = e.target.password.value;
    // const confirmPassword = e.target.confirmpassword.value;
    // console.log(fullname, email, password, photo);

    if (password.length < 6) {
      alert("password must be grater than 6");
      return;
    }

    // if (password !== confirmPassword) {
    //   alert("password and confirm password must be same");
    // }

    if (!/[a-z]/.test(password)) {
      alert("password must contain at least one lower case letter");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      alert("password must contain at least one upper case letter");
      return;
    }

    if (!/\d/.test(password)) {
      alert("password must contain at least one number");
      return;
    }

    if (!/[@#$]/.test(password)) {
      alert("password must contain at least one special character");
      return;
    }

    handleSignup(email, password)
      .then((userCredential) => {
        // Signed up
        const user = userCredential.user;

        // console.log(user);
        alert("User sign up successfully");
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
      });
  };
  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <h2 className="font-semibold text-2xl text-center py-5">
          Register your account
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
            {/* name */}
            <label className="label">Name</label>
            <input
              type="text"
              name="fullname"
              className="input"
              placeholder="Name"
              required
            />

            {/* {nameError && <p className="text-red-400 text-xs">{nameError}</p>} */}
            {/* photo URL */}
            <label className="label">Photo URL</label>
            <input
              type="text"
              name="photo"
              className="input"
              placeholder="Photo URL"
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

            <button type="submit" className="btn btn-neutral mt-4">
              Register
            </button>
            <p className="font-semibold text-center pt-5">
              Already Have An Account ?
              <NavLink className="text-secondary" to="/signin">
                Login
              </NavLink>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
