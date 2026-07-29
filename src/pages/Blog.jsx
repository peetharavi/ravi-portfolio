import { blogs } from "../data/blogs";
import { Link } from "react-router-dom";

export default function Blog() {
  return (
    <div className="px-10 py-20">
      <h1 className="text-3xl mb-10">Blog</h1>

      {blogs.map((b) => (
        <div key={b.slug}>
          <Link to={`/blog/${b.slug}`} className="text-indigo-600">
            {b.title}
          </Link>
        </div>
      ))}
    </div>
  );
}