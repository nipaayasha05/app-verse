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
    document.title = "Profile";
  }, []);
  //   console.log(user);
  return (
    <div>
      <form onSubmit={handleUpdate}>
        {/* {user.photoURL} */}
        <label className="label">Name</label>
        <input
          type="text"
          name="fullname"
          className="input"
          placeholder="Name"
        />
        <br />
        <label className="label">Photo URL</label>
        <input
          type="text"
          name="photo"
          className="input"
          placeholder="Photo URL"
        />
        <button type="submit" className="btn">
          Update
        </button>
      </form>
      {/* <img src={updateUser?.user?.photoURL} alt="" /> */}
      <img src={user?.photoURL} alt="" />
      {user?.displayName}
      <br></br>
      {user?.email}
      {/* {updateUser?.user?.displayname} */}
    </div>
  );
};

export default Profile;
