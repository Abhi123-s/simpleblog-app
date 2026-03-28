import { useParams } from "react-router-dom";
import blogs from "../data/blogs";

function BlogDetail() {
  const { id } = useParams();

  const blog = blogs.find((b) => b.id === parseInt(id));

  if (!blog) {
    return <p className="p-4">Blog not found</p>;
  }

  return (
    <div className="p-6 mt-16 max-w-3xl mx-auto">
      
      <h1 className="text-2xl font-bold mb-4">
        {blog.title}
      </h1>

      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-64 object-cover rounded"
      />

      <div className="text-gray-500 mt-2">
        <p>{blog.author}</p>
        <p>{blog.date}</p>
      </div>

      <p className="mt-4 text-gray-700">
        {blog.content}
      </p>
    </div>
  );
};

export default BlogDetail;