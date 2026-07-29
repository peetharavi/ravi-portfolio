import React from "react";
import profile from "../assets/ravi7.png";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <section className="min-h-screen flex items-center bg-[#050816] text-white px-6 md:px-20 pt-24">
      
      <div className="grid md:grid-cols-2 gap-10 items-center w-full">

        {/* LEFT → IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center relative"
        >
          {/* Glow */}
          <div className="absolute w-72 h-72 bg-blue-500 opacity-20 blur-3xl rounded-full"></div>

          <img
            src={profile}
            alt="Ravi"
            className="w-[300px] md:w-[400px] object-contain drop-shadow-2xl"
          />
        </motion.div>

        {/* RIGHT → TEXT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-blue-400 mb-2">Hi, I am</p>

          <h2 className="text-xl md:text-2xl font-semibold mb-2">
            Ravi Peetha
          </h2>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
            <Typewriter
              words={[
                "Innovation Manager",
                "IoT Specialist",
                "AI Builder",
              ]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={40}
              delaySpeed={1500}
            />
          </h1>

          <p className="text-gray-400 mb-6 max-w-lg">
            Building scalable IoT, AI, and smart infrastructure solutions.
          </p>

          <div className="flex gap-4">
            <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105 transition">
              View Work
            </button>

            <button className="px-6 py-3 rounded-lg border border-gray-500 hover:bg-white hover:text-black transition">
              Download CV
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Home;