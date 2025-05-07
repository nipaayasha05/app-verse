import React, { createContext, useEffect, useRef, useState } from "react";
import { Outlet } from "react-router";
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

export const valueContext = createContext();

const RootLayout = () => {
  const [user, setUser] = useState(null);
  // console.log(user);
  const emailRef = useRef();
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
      })
      .catch((error) => {
        // An error happened.
      });
  };

  const updateUser = (updatedData) => {
    return updateProfile(auth.currentUser, updatedData);
  };
  const provider = new GoogleAuthProvider();

  const handleGoogleSignIn = (email, provider) => {
    return signInWithPopup(email, provider);
  };
  const contextValues = {
    handleLogin,
    handleSignup,
    setUser,
    user,
    handleLogOut,
    provider,
    updateUser,
    handleGoogleSignIn,
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      // console.log(currentUser);
      setUser(currentUser);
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
        <Outlet></Outlet>
      </valueContext.Provider>
    </div>
  );
};

export default RootLayout;
