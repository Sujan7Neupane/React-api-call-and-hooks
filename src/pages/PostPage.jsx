import React, { useEffect, useState } from "react";
import axios from "axios";

const PostPage = () => {
  const [posts, setPosts] = useState([]);

  console.log(posts);

  useEffect(() => {
    // fetch("https://jsonplaceholder.typicode.com/posts")
    //   .then((res) => res.json())
    //   .then((data) => console.log(data))
    //   .catch((err) => console.log(err.message));

    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => setPosts(res.data))
      .catch((err) => console.log(err.message));
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {posts.map((post) => (
        <div
          key={post.id}
          className="bg-white rounded-lg shadow-md border border-gray-200 p-5"
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            {post.title}
          </h2>

          <p className="text-gray-600 mb-4">{post.body}</p>

          <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded">
            View Post
          </button>
        </div>
      ))}
    </div>
  );
};

export default PostPage;
