import { useParams } from "react-router-dom";
import { blogs } from "../data/blogs";

export default function BlogDetail() {
  const { slug } = useParams();
  const blog = blogs.find((b) => b.slug === slug);

  return (
    <div className="px-10 py-20">
      <h1 className="text-3xl mb-4">{blog.title}</h1>
      <p>{blog.content}</p>
    </div>
  );
}