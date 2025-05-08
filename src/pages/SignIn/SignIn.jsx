import {
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithPopup,
} from "firebase/auth";
import React, { useContext, useEffect, useRef } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { auth } from "../../firebase/firebase.config";
import { valueContext } from "../../RootLayout/RootLayout";
import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast";

const SignIn = () => {
  const { handleLogin, setUser, provider } = useContext(valueContext);
  // console.log(contextValue);
  const location = useLocation();
  const from = location?.state?.from;
  const navigate = useNavigate();

  const emailRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    // console.log(email, password);

    handleLogin(email, password)
      .then((userCredential) => {
        // Signed in
        const currentUser = userCredential.user;
        navigate(from ? from : "/");
        toast.success("User LogIn Successfully");

        // alert("User LogIn successfully");
        console.log(currentUser);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorCode, errorMessage);
      });
  };

  const handleGoogleSignIn = () => {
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

  const handleForgetPassword = () => {
    console.log(emailRef.current.value);
    const email = emailRef.current.value;
    sendPasswordResetEmail(auth, email).then(() => {
      toast.success("A password reset email is sent.please check your email");
    });
  };

  useEffect(() => {
    document.title = "AppVerse || LogIn";
  }, []);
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
              ref={emailRef}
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
              <button
                onClick={() => handleForgetPassword()}
                className="link link-hover"
              >
                Forgot password?
              </button>
            </div>

            {/* google */}
            <button
              onClick={handleGoogleSignIn}
              className="btn mt-2 w-[320px] mr-5  mx-auto "
            >
              <FcGoogle size={24} /> Login with Google
            </button>

            {/* {error && <p className="text-red-400 text-xs">{error}</p>} */}

            <button type="submit" className="btn btn-neutral mt-4 mr-5">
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
