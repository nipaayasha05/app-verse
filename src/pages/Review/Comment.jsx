import React, { useState } from "react";

const Comment = () => {
  const [comment, setComment] = useState([]);
  const [text, setText] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    setText([...comment, text]);
    setComment("");
  };

  const handleChange = (e) => {
    setComment(e.target.value);
  };
  return (
    <div className="w-[350px] mx-auto space-y-3">
      <form onSubmit={handleSubmit}>
        <div>
          <input
            className="w-10/12  h-10 border  "
            type="text"
            name="name"
            id="name"
            value={comment}
            onChange={handleChange}
          />
        </div>
        <div>
          <button type="submit" className="btn mt-2  bg-gray-500 text-white">
            Post
          </button>
        </div>
      </form>
      <p className="w-[350px] h-[100px] border">{text}</p>
    </div>
  );
};

export default Comment;
