import { Link } from "react-router-dom";

function BlogCard({ blog }) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden 
      transform hover:scale-105 hover:shadow-2xl transition duration-300">

      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">

        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
          {blog.category}
        </span>

        <h2 className="text-lg font-semibold mt-2 hover:text-blue-600 transition">
          {blog.title}
        </h2>

        <p className="text-gray-600 text-sm mt-2">
          {blog.description}
        </p>

        <div className="text-sm text-gray-500 mt-2">
          <p>Author : {blog.author}</p>
          <p>Date : {blog.date}</p>
        </div>

        <Link to={`/blog/${blog.id}`}>
          <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded 
            hover:bg-blue-700 hover:scale-105 transition">
            Read More
          </button>
        </Link>

      </div>
    </div>
  );
};

export default BlogCard;