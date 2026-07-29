import React from "react";
import profile from "../assets/ravi7.png";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="bg-[#050816] text-white">

      {/* HERO */}
      <section className="min-h-screen flex items-center px-6 md:px-20 pt-24">
        <div className="grid md:grid-cols-2 gap-10 items-center w-full">

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center relative"
          >
            <div className="absolute w-72 h-72 bg-blue-500 opacity-20 blur-3xl rounded-full"></div>

            <img
              src={profile}
              alt="Ravi"
              className="w-[300px] md:w-[400px] object-contain"
            />
          </motion.div>

          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-blue-400 mb-2">Hi, I am</p>

            <h2 className="text-xl md:text-2xl font-semibold mb-2">
              Ravi Peetha
            </h2>

            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              <Typewriter
                words={["Innovation Manager", "IoT Specialist", "AI Builder"]}
                loop
                cursor
              />
            </h1>

            <p className="text-gray-400 mb-6 max-w-lg">
              Building scalable IoT, AI, and smart infrastructure solutions.
            </p>

            <div className="flex gap-4 flex-wrap">
              <Link to="/projects">
                <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105 transition">
                  View Work
                </button>
              </Link>

              <a
                href="/Ravi_Peetha_CV.pdf"
                download
                className="px-6 py-3 rounded-lg border border-gray-500 hover:bg-white hover:text-black transition"
              >
                Download CV
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CARDS SECTION */}
      <section className="px-6 md:px-20 py-20">
        <h2 className="text-3xl font-bold text-center mb-10">
          What this space is for
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Blogs", desc: "A living journal of ideas, perspectives, and lessons from building in the intersection of technology and innovation. This is where I think out loud — about the future, product thinking, and what it takes to turn ideas into reality." },
            { title: "AI Updates", desc: "Tracking the evolution of AI in real time. From breakthroughs to hands-on implementations, this space explores how intelligent systems are transforming industries — and how I’m leveraging them to build smarter solutions." },
            { title: "Experiments", desc: "Where ideas become reality. Rapid prototypes, bold concepts, and explorations across IoT, AI, and smart infrastructure. This is the playground for innovation — testing what’s possible and pushing boundaries." },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:scale-105 transition"
            >
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOLLOW */}
      <section className="px-6 md:px-20 pb-20">
        <div className="p-8 rounded-2xl bg-white/5 border border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h2 className="text-2xl font-semibold">Follow the journey</h2>
            <p className="text-gray-400 text-sm">
              Connect with me across platforms.
            </p>
          </div>

          <div className="flex gap-4 flex-wrap">
            <a href="#" className="px-4 py-2 border rounded-full">LinkedIn</a>
            <a href="#" className="px-4 py-2 border rounded-full">GitHub</a>
            <a href="#" className="px-4 py-2 border rounded-full">Instagram</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 md:px-20 py-6 flex flex-col md:flex-row justify-between text-gray-400 text-sm">
        <p>© 2026 Ravi Peetha</p>

        <div className="flex gap-6 mt-3 md:mt-0">
          <Link to="/blogs">Blogs</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </footer>

    </div>
  );
};

export default Home;