import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="text-center py-20 px-6">
      <motion.img
        src="/profile.jpg"
        className="w-32 h-32 rounded-full mx-auto mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />

      <h1 className="text-5xl font-bold mb-4">Ravi Peetha</h1>

      <p className="text-xl text-gray-500 mb-4">
        Innovation Manager | IoT & AI Leader
      </p>

      <p className="max-w-2xl mx-auto text-gray-400 mb-8">
        Building smart infrastructure and safety systems using IoT, AI, and cloud technologies.
      </p>

      <div className="flex justify-center gap-4">
        <a href="/projects" className="bg-indigo-600 px-6 py-3 rounded text-white">
          Projects
        </a>
        <a href="/blog" className="border px-6 py-3 rounded">
          Blog
        </a>
      </div>
    </div>
  );
}