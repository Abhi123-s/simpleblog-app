import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="bg-blue-600 text-white p-4 flex justify-between fixed top-0 left-0 w-full z-50 shadow-md">
      <h1 className="font-bold text-lg">My Blog</h1>

      <Link to="/" className="hover:underline">
        Blogs
      </Link>
    </div>
  );
};

export default Navbar;