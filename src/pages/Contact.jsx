import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.div
      className="px-6 py-20 max-w-3xl mx-auto text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="text-4xl font-bold mb-6">Contact</h1>

      <p className="text-gray-600 dark:text-gray-400 mb-4">
        Email: ravipeetha@example.com
      </p>

      <p>
        LinkedIn:
        <a
          href="https://linkedin.com/in/YOUR_PROFILE"
          target="_blank"
          className="text-indigo-500 ml-2"
        >
          View Profile
        </a>
      </p>
    </motion.div>
  );
}