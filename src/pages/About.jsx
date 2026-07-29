import Reveal from "../components/Reveal";

export default function About() {
  return (
    <div className="min-h-screen pt-32 px-6 md:px-20">

      <Reveal>
        <h1 className="text-4xl font-semibold mb-16">
          Experience
        </h1>
      </Reveal>

      <div className="space-y-12 border-l border-white/10 pl-6">

        <Reveal>
          <div>
            <h2 className="text-lg font-medium">Innovation Manager</h2>
            <p className="text-gray-400 text-sm">2023 — Present</p>
            <p className="text-gray-400 mt-2">
              Leading development of smart IoT and AI-driven systems.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div>
            <h2 className="text-lg font-medium">Full Stack Developer</h2>
            <p className="text-gray-400 text-sm">2021 — 2023</p>
            <p className="text-gray-400 mt-2">
              Built scalable applications and APIs.
            </p>
          </div>
        </Reveal>

      </div>

    </div>
  );
}