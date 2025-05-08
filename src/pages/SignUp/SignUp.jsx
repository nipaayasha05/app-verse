import React, { useContext, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import { auth } from "../../firebase/firebase.config";
import { valueContext } from "../../RootLayout/RootLayout";
import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast";

const SignUp = () => {
  const { handleSignup, setUser, updateUser, provider } =
    useContext(valueContext);
  const location = useLocation();
  const from = location?.state?.from;
  const navigate = useNavigate();
  console.log(handleSignup);
  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log(e.target.fullname.value);
    const fullname = e.target.fullname.value;
    const email = e.target.email.value;
    const photo = e.target.photo.value;
    const password = e.target.password.value;

    if (password.length < 6) {
      toast.error("password must be grater than 6");
      return;
    }

    if (!/[a-z]/.test(password)) {
      toast.error("password must contain at least one lower case letter");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      toast.error("password must contain at least one upper case letter");
      return;
    }

    handleSignup(email, password)
      .then((userCredential) => {
        // Signed up
        const user = userCredential.user;
        updateUser({ displayName: fullname, photoURL: photo });
        setUser({ ...user, displayName: fullname, photoURL: photo });
        console.log(user);
        navigate(from ? from : "/");
        toast.success("User Register successfully");
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
      });
  };

  const handleGoogleSignUp = () => {
    console.log("signIn");
    signInWithPopup(auth, provider)
      .then((result) => {
        const currentUser = result.user;
        setUser(currentUser);
        navigate(from ? from : "/");
        toast.success("User LogIn Successfully");
        console.log(currentUser);
      })
      .catch((error) => {});
  };

  useEffect(() => {
    document.title = "AppVerse || Register";
  }, []);

  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl ">
        <h2 className="font-semibold text-2xl text-center py-5">
          Register your account
        </h2>
        <form onSubmit={handleSubmit} className="card-body">
          <fieldset className="fieldset">
            {/* name */}
            <label className="label">Name</label>
            <input
              type="text"
              name="fullname"
              className="input"
              placeholder="Name"
              required
            />

            {/* email */}
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Email"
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
            <label className="label ">Password</label>
            <input
              type="password"
              name="password"
              className="input"
              placeholder="Password"
              required
            />

            {/* google */}
            <button
              onClick={handleGoogleSignUp}
              className="btn mt-2 w-[320px] mr-5  mx-auto
             "
            >
              <FcGoogle size={24} /> Login with Google
            </button>

            <button type="submit" className="btn btn-neutral mt-4 mr-5">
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
