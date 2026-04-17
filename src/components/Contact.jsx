import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "YOUR_SERVICE_ID",
      "YOUR_TEMPLATE_ID",
      form.current,
      "YOUR_PUBLIC_KEY"
    );

    alert("Message sent!");
  };

  return (
    <section className="p-20 text-center bg-gray-900">
      <h2 className="text-3xl font-bold mb-6">Contact</h2>

      {/* 🔗 CONTACT LINKS */}
      <div className="flex justify-center gap-6 flex-wrap mb-10">
        
        <a
          href="mailto:ndimandemxolisi@gmail.com"
          className="flex items-center gap-2 bg-gray-800 px-5 py-3 rounded-xl hover:bg-white hover:text-black transition"
        >
          <MdEmail size={20} />
          Email
        </a>

        <a
          href="https://linkedin.com/in/mxolisi-ndimande-1442173b7"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-gray-800 px-5 py-3 rounded-xl hover:bg-blue-600 hover:text-white transition"
        >
          <FaLinkedin size={20} />
          LinkedIn
        </a>

        <a
          href="https://github.com/MxolisiNdimande"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-gray-800 px-5 py-3 rounded-xl hover:bg-white hover:text-black transition"
        >
          <FaGithub size={20} />
          GitHub
        </a>

      </div>

      {/* ✉️ CONTACT FORM */}
      <form
        ref={form}
        onSubmit={sendEmail}
        className="max-w-xl mx-auto space-y-4"
      >
        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          className="w-full p-3 rounded bg-gray-800"
          required
        />

        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          className="w-full p-3 rounded bg-gray-800"
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          className="w-full p-3 rounded bg-gray-800"
          required
        />

        <button className="bg-white text-black px-6 py-3 rounded-xl hover:scale-105 transition">
          Send Message
        </button>
      </form>
    </section>
  );
}