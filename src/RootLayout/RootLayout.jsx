import React, { createContext, useEffect, useRef, useState } from "react";
import { Outlet, useNavigate } from "react-router";
import Navbar from "../components/Navbar/Navbar";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase/firebase.config";
import Loading from "../pages/Loading/Loading";
import toast from "react-hot-toast";
import Footer from "../components/Footer/Footer";

export const valueContext = createContext();

const RootLayout = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  // console.log(user);

  const { state } = useNavigate();

  const handleLogin = (email, password) => {
    // console.log("Inside handle login", email, password);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const handleSignup = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const handleLogOut = () => {
    signOut(auth)
      .then(() => {
        // Sign-out successful.
        toast.success("User LogOut Successfully");
      })
      .catch((error) => {
        // An error happened.
      });
  };

  const updateUser = (updatedData) => {
    return updateProfile(auth.currentUser, updatedData);
  };
  const provider = new GoogleAuthProvider();

  const contextValues = {
    handleLogin,
    handleSignup,
    setUser,
    user,
    handleLogOut,
    provider,
    updateUser,
    loading,
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      // console.log(currentUser);
      setUser(currentUser);
      setLoading(false);
      // if (user) {
      //   // User is signed in, see docs for a list of available properties
      //   // https://firebase.google.com/docs/reference/js/auth.user
      //   const uid = currentUser.uid;
      //   // ...
      // } else {
      //   // User is signed out
      //   // ...
      // }
    });
    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <div>
      <valueContext.Provider value={contextValues}>
        <Navbar></Navbar>
        <div className="min-h-[calc(100vh-288px)] ">
          {state == "loading" ? <Loading></Loading> : <Outlet></Outlet>}
        </div>

        <Footer></Footer>
      </valueContext.Provider>
    </div>
  );
};

export default RootLayout;
