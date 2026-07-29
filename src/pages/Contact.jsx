import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 👉 Replace with your email logic (EmailJS or backend)
    alert("Message sent successfully 🚀");
  };

  return (
    <section className="min-h-screen bg-[#050816] text-white px-6 md:px-20 py-24">

      {/* HEADER */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">
          Let’s Connect
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          Have a project, idea, or opportunity? Let’s discuss how we can build something impactful together.
        </p>
      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-2 gap-12">

        {/* LEFT - CONTACT INFO */}
        <div className="space-y-6">

          {/* EMAIL */}
          <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-blue-500 transition">
            <h3 className="text-lg font-semibold mb-2">📧 Email & Mobile</h3>
            <p className="text-gray-400">ravipeetha01@gmail.com</p>
            <p className="text-gray-400">+91 9949492654</p>
          </div>

          {/* LINKEDIN */}
          <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-blue-500 transition">
            <h3 className="text-lg font-semibold mb-2">💼 LinkedIn</h3>
            <a
              href="https://www.linkedin.com/in/peetha-ravi/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              View Profile →
            </a>
          </div>

          {/* LOCATION */}
          <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-blue-500 transition">
            <h3 className="text-lg font-semibold mb-2">📍 Location</h3>
            <p className="text-gray-400">INDIA, UAE, KSA, USA</p>
          </div>

          {/* CTA */}
          <div className="mt-10 p-6 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-center">
            <h3 className="text-xl font-semibold mb-2">
              Open to Opportunities
            </h3>
            <p className="text-sm">
              Available for AI, IoT & Smart Infrastructure Projects
            </p>
          </div>

        </div>

        {/* RIGHT - CONTACT FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/5 p-8 rounded-xl border border-white/10 space-y-6"
        >

          <h3 className="text-xl font-semibold mb-4">
            Send a Message
          </h3>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full p-3 rounded bg-[#0a0f1f] border border-white/10 focus:outline-none focus:border-blue-500"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full p-3 rounded bg-[#0a0f1f] border border-white/10 focus:outline-none focus:border-blue-500"
          />

          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            required
            className="w-full p-3 rounded bg-[#0a0f1f] border border-white/10 focus:outline-none focus:border-blue-500"
          ></textarea>

          <button
            type="submit"
            className="w-full py-3 rounded bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 transition"
          >
            Send Message 🚀
          </button>
        </form>

      </div>
    </section>
  );
}