import { useState, useEffect } from "react";
import blogs from "../data/blogs";
import BlogCard from "../components/BlogCard";
import LoadingSkeleton from "../components/LoadingSkeleton";

function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  // simulate loading
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  // get categories
  const categories = ["All"];
  blogs.forEach((b) => {
    if (!categories.includes(b.category)) {
      categories.push(b.category);
    }
  });

  // filter blogs
  let filtered = blogs;

  if (search !== "") {
    filtered = filtered.filter((b) =>
      b.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (category !== "All") {
    filtered = filtered.filter((b) => b.category === category);
  }

  return (
    <div className="p-4 mt-16">

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search blogs..."
        className="border p-2 w-full mb-4 rounded"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* CATEGORY */}
      <div className="flex gap-2 flex-wrap mb-4">
        {categories.map((cat, i) => (
          <button
            key={i}
            onClick={() => setCategory(cat)}
            className={
              "px-3 py-1 rounded " +
              (category === cat
                ? "bg-blue-600 text-white"
                : "bg-gray-200")
            }
          >
            {cat}
          </button>
        ))}
      </div>

      {/* BLOGS */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading
          ? [1, 2, 3, 4, 5, 6].map((i) => (
              <LoadingSkeleton key={i} />
            ))
          : filtered.map((b) => (
              <BlogCard key={b.id} blog={b} />
            ))}
      </div>

    </div>
  );
}

export default Home;