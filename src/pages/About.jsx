import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="px-6 md:px-20 py-20 max-w-5xl mx-auto">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          About Me
        </h1>

        <p className="text-lg text-gray-500 dark:text-gray-400">
          Driving innovation at the intersection of IoT, AI, and smart infrastructure
        </p>
      </motion.div>

      {/* Intro */}
      <div className="mb-12 space-y-6 text-lg leading-relaxed text-gray-700 dark:text-gray-300">
        <p>
          I am an <span className="font-semibold text-indigo-500">Innovation Manager</span> with over 8+ years of experience leading large-scale digital transformation initiatives across industrial and smart infrastructure domains.
        </p>

        <p>
          My work focuses on building intelligent systems using <span className="font-semibold">IoT, AI, and cloud technologies</span> to enhance safety, operational efficiency, and real-time decision-making.
        </p>

        <p>
          I specialize in bridging the gap between <span className="font-semibold">business vision and technical execution</span>, delivering scalable solutions that create measurable impact.
        </p>
      </div>

      {/* Key Highlights */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">

        <div className="p-6 rounded-xl bg-gray-100 dark:bg-[#111827]">
          <h2 className="text-xl font-semibold mb-4 text-indigo-500">
            Leadership & Impact
          </h2>
          <ul className="space-y-3 text-gray-600 dark:text-gray-400">
            <li>• Led multi-million-dollar IoT deployments</li>
            <li>• Managed cross-functional global teams</li>
            <li>• Delivered enterprise-scale smart solutions</li>
            <li>• Stakeholder management across business & tech</li>
          </ul>
        </div>

        <div className="p-6 rounded-xl bg-gray-100 dark:bg-[#111827]">
          <h2 className="text-xl font-semibold mb-4 text-indigo-500">
            Technical Expertise
          </h2>
          <ul className="space-y-3 text-gray-600 dark:text-gray-400">
            <li>• IoT Architecture & Deployment</li>
            <li>• AI / Video Analytics Systems</li>
            <li>• Cloud Platforms & Integration</li>
            <li>• Smart Safety & Monitoring Solutions</li>
          </ul>
        </div>

      </div>

      {/* Signature Projects */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold mb-6">
          Signature Work
        </h2>

        <div className="space-y-6">

          <div className="p-6 rounded-xl border dark:border-gray-700">
            <h3 className="text-xl font-semibold mb-2">
              ARAMCO Safety Command Center
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Delivered a large-scale IoT-enabled safety monitoring system integrating real-time analytics, improving operational visibility and incident response.
            </p>
          </div>

          <div className="p-6 rounded-xl border dark:border-gray-700">
            <h3 className="text-xl font-semibold mb-2">
              Smart Site Monitoring Platform
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Designed and implemented intelligent monitoring solutions with real-time tracking and predictive insights for industrial environments.
            </p>
          </div>

          <div className="p-6 rounded-xl border dark:border-gray-700">
            <h3 className="text-xl font-semibold mb-2">
              AI Video Analytics Systems
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Built AI-powered surveillance solutions to enhance compliance, safety enforcement, and automation in high-risk environments.
            </p>
          </div>

        </div>
      </div>

      {/* Philosophy */}
      <div className="mb-16 p-8 rounded-xl bg-indigo-600 text-white">
        <h2 className="text-2xl font-bold mb-4">
          My Approach
        </h2>

        <p className="text-lg leading-relaxed">
          I believe technology should not just solve problems—but create intelligent ecosystems that drive continuous improvement. My focus is on building scalable, future-ready solutions that align innovation with real-world business impact.
        </p>
      </div>

      {/* Call to Action */}
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-4">
          Let’s Build Something Impactful
        </h2>

        <p className="text-gray-500 mb-6">
          Open to leadership roles, innovation-driven teams, and strategic collaborations.
        </p>

        <a
          href="/contact"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg"
        >
          Get In Touch
        </a>
      </div>

    </div>
  );
}