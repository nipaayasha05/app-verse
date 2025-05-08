import React, { useContext, useEffect } from "react";
import { valueContext } from "../../RootLayout/RootLayout";

const Profile = () => {
  const { user, setUser, updateUser } = useContext(valueContext);

  const handleUpdate = (e) => {
    e.preventDefault();
    const fullname = e.target.fullname.value;
    const photo = e.target.photo.value;
    console.log(fullname, photo);
    updateUser({
      displayName: fullname,
      photoURL: photo,
    })
      .then(() => {
        setUser({
          ...user,
          displayName: fullname,
          photoURL: photo,
        });
      })
      .catch((error) => {
        setUser(error);
      });
  };

  useEffect(() => {
    document.title = "AppVerse || Profile";
  }, []);
  //   console.log(user);
  return (
    <div className="mt-10 mb-10 mx-auto rounded-box shadow-md shadow-gray-500 w-[350px] m-3 py-5">
      <img
        className="mx-auto w-[250px]  rounded-xl "
        src={user?.photoURL}
        alt=""
      />
      <p className="text-center">{user?.displayName}</p>

      <p className="text-center"> {user?.email}</p>

      <form className="text-center space-y-1" onSubmit={handleUpdate}>
        {/* {user.photoURL} */}
        <label className="label">Name</label>
        <br />
        <input
          type="text"
          name="fullname"
          className="input"
          placeholder="Name"
        />
        <br />
        <label className="label">Photo URL</label>
        <br />
        <input
          type="text"
          name="photo"
          className="input"
          placeholder="Photo URL"
        />
        <br />
        <div className=" ">
          <button
            type="submit"
            className="btn mt-2 text-xl bg-gray-500 text-white "
          >
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default Profile;
