import React, { useState } from "react";

const Comment = () => {
  const [comment, setComment] = useState("");
  const [text, setText] = useState([]);
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    console.log(name);
  };

  const handleChange = (e) => {
    const name = e.target.value;
    setText({ ...text, name });
  };
  return (
    <div className="w-11/12 mx-auto">
      <form onSubmit={handleSubmit}>
        <div>
          <input
            className="w-10/12  h-10 border  "
            type="text"
            name="name"
            id="name"
            onChange={handleChange}
          />
        </div>
        <div>
          <button type="submit" className="">
            Post
          </button>
        </div>
      </form>
      <p>{text.name}</p>
    </div>
  );
};

export default Comment;
