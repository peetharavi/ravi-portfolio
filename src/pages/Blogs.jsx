export default function Blogs() {
  return (
    <section className="min-h-screen bg-[#050816] text-white px-6 md:px-20 py-24">
      <h1 className="text-4xl font-bold mb-10">Blogs</h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:scale-105 transition">
          <h2 className="text-xl font-semibold mb-2">My First Blog</h2>
          <p className="text-gray-400 text-sm">
            Thoughts on development and learning journey.
          </p>
        </div>

        <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:scale-105 transition">
          <h2 className="text-xl font-semibold mb-2">React Tips</h2>
          <p className="text-gray-400 text-sm">
            Best practices I follow while building apps.
          </p>
        </div>
      </div>
    </section>
  );
}