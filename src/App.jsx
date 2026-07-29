import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "./components/Navbar";
// import CursorGlow from "./components/CursorGlow";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Contact from "./pages/Contact";

import ProjectDetails from "./pages/ProjectDetails";

import Blogs from "./pages/Blogs";



export default function App() {
  const location = useLocation();

  return (
    <div className="bg-[#050816] min-h-screen text-white">
      
      {/* Optional cursor glow */}
      {/* <CursorGlow /> */}

      <Navbar />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>

          <Route
            path="/"
            element={
              <PageWrapper>
                <Home />
              </PageWrapper>
            }
          />

          <Route
            path="/projects"
            element={
              <PageWrapper>
                <Projects />
              </PageWrapper>
            }
          />

          <Route
            path="/about"
            element={
              <PageWrapper>
                <About />
              </PageWrapper>
            }
          />

          <Route path="/blogs" element={<Blogs />} />

          <Route
            path="/contact"
            element={
              <PageWrapper>
                <Contact />
              </PageWrapper>
            }
          />

          <Route path="/projects/:id" element={<ProjectDetails />} />

        </Routes>
      </AnimatePresence>
    </div>
  );
}






// 🔥 PAGE ANIMATION WRAPPER (IMPORTANT)
const PageWrapper = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
};