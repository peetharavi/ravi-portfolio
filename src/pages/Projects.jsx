import { projects } from "../data/projects";

export default function Projects() {
  return (
    <div className="px-10 py-20">
      <h1 className="text-3xl mb-10">Projects</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <div key={i} className="p-6 bg-gray-100 dark:bg-[#111827] rounded">
            <h2 className="text-xl mb-2">{p.title}</h2>
            <p className="text-gray-500">{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}