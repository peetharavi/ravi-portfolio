import { useState } from "react";

const certificateGroups = [
  {
    category: "Security & Safety",
    icon: "🛡",
    items: [
      {
        name: "System Security Engineer License",
        org: "SIRA, Dubai UAE",
        logo: "https://cdn-icons-png.flaticon.com/512/3064/3064197.png",
        link: "#",
        highlight: true
      },
      {
        name: "NEBOSH Health and Safety at Work",
        org: "NEBOSH",
        logo: "https://cdn-icons-png.flaticon.com/512/2910/2910791.png",
        link: "#"
      },
      {
        name: "OSHA Construction Industry Certificate",
        org: "IASP",
        logo: "https://cdn-icons-png.flaticon.com/512/3209/3209265.png",
        link: "#"
      }
    ]
  },
  {
    category: "Artificial Intelligence & Generative AI",
    icon: "🧠",
    items: [
      {
        name: "Generative AI Overview for Project Managers",
        org: "PMI",
        logo: "https://cdn-icons-png.flaticon.com/512/2721/2721297.png",
        link: "#"
      },
      {
        name: "Generative AI Mastermind",
        org: "Outskill",
        logo: "https://cdn-icons-png.flaticon.com/512/4712/4712027.png",
        link: "#"
      },
      {
        name: "Certified ChatGPT & AI Tools",
        org: "Skill Nation",
        logo: "https://cdn-icons-png.flaticon.com/512/4712/4712035.png",
        link: "#"
      }
    ]
  },
  {
    category: "IoT & LoRaWAN",
    icon: "🌐",
    items: [
      {
        name: "Academy for LoRaWAN",
        org: "Semtech",
        logo: "https://cdn-icons-png.flaticon.com/512/2721/2721291.png",
        link: "#"
      },
      {
        name: "IoT Foundation Series",
        org: "AWS",
        logo: "https://cdn-icons-png.flaticon.com/512/873/873107.png",
        link: "#"
      },
      {
        name: "The Things Academy",
        org: "TTI",
        logo: "https://cdn-icons-png.flaticon.com/512/2721/2721264.png",
        link: "#"
      },
      {
        name: "TTN Certifications (All Levels)",
        org: "The Things Industries",
        logo: "https://cdn-icons-png.flaticon.com/512/2721/2721295.png",
        link: "#"
      }
    ]
  },
  {
    category: "Project & Product Management",
    icon: "📊",
    items: [
      {
        name: "Project Management Foundations",
        org: "LinkedIn",
        logo: "https://cdn-icons-png.flaticon.com/512/174/174857.png",
        link: "#"
      },
      {
        name: "Product Management Foundation",
        org: "Sachin Sharma",
        logo: "https://cdn-icons-png.flaticon.com/512/1055/1055687.png",
        link: "#"
      },
      {
        name: "Scrum Master Basics",
        org: "Career Ninja",
        logo: "https://cdn-icons-png.flaticon.com/512/2721/2721290.png",
        link: "#"
      }
    ]
  }
];

export default function CertificatesSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="mt-20">
      <h2 className="text-2xl font-semibold mb-10">
        Certificates & Licenses
      </h2>

      {certificateGroups.map((group, i) => (
        <div key={i} className="mb-6 border border-white/10 rounded-xl overflow-hidden">

          {/* HEADER (CLICKABLE) */}
          <div
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="cursor-pointer flex justify-between items-center p-5 bg-white/5 hover:bg-white/10 transition"
          >
            <h3 className="text-lg font-semibold text-blue-400 flex items-center gap-2">
              <span>{group.icon}</span>
              {group.category}
            </h3>

            <span className="text-gray-400">
              {openIndex === i ? "−" : "+"}
            </span>
          </div>

          {/* CONTENT */}
          {openIndex === i && (
            <div className="p-6 grid md:grid-cols-2 gap-6 bg-[#0a0f1f]">

              {group.items.map((cert, index) => (
                <div
                  key={index}
                  className={`flex gap-4 items-center p-4 rounded-lg border transition ${
                    cert.highlight
                      ? "bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/30"
                      : "bg-white/5 border-white/10 hover:border-blue-500"
                  }`}
                >
                  {/* LOGO */}
                  <img
                    src={cert.logo}
                    alt="logo"
                    className="w-10 h-10 object-contain bg-white rounded p-1"
                  />

                  {/* TEXT */}
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-white">
                      {cert.name}
                    </h4>

                    <p className="text-xs text-gray-400 mb-1">
                      {cert.org}
                    </p>

                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-400 hover:underline"
                    >
                      View Credential →
                    </a>
                  </div>
                </div>
              ))}

            </div>
          )}

        </div>
      ))}
    </div>
  );
}