import React, { createContext, useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router";
import Navbar from "../components/Navbar/Navbar";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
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

  const { state } = useNavigate();

  const handleLogin = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const handleSignup = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const handleLogOut = () => {
    signOut(auth)
      .then(() => {
        toast.success("User LogOut Successfully");
      })
      .catch((error) => {});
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
      setUser(currentUser);
      setLoading(false);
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
