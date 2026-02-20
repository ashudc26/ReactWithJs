import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_gpwggqq",
        "template_xj4z8il",
        form.current,
        "NrEcP2EKknIOhBD-M"
      )
      .then(() => {
        alert("Message sent successfully!");
        form.current.reset();
      })
      .catch(() => {
        alert("Something went wrong!");
      });
  };

  return (
    <div className="py-20 bg-gradient-to-r from-[#fff1ef] to-[#ffe4df]">
      <h1 className="text-center text-4xl font-bold mb-6">Let's Connect</h1>

      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        I'm always open to discussing new opportunities, product development,
        and frontend engineering roles. Feel free to reach out.
      </p>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto px-6">

        {/* Left Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="font-semibold text-lg">📧 Email</h2>
            <p className="text-gray-600">ashokchoda7@gmail.com</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="font-semibold text-lg">📍 Location</h2>
            <p className="text-gray-600">Bengaluru, India</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="font-semibold text-lg">💼 LinkedIn</h2>
            <a
              href="https://linkedin.com/in/ashok-kumar-ch"
              className="text-red-600"
              target="_blank"
              rel="noreferrer"
            >
              View Profile
            </a>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          ref={form}
          onSubmit={sendEmail}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="bg-white p-8 rounded-xl shadow-xl space-y-5"
        >
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="w-full border rounded-lg px-4 py-3"
          />

          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="w-full border rounded-lg px-4 py-3"
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            className="w-full border rounded-lg px-4 py-3"
          />

          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            required
            className="w-full border rounded-lg px-4 py-3"
          />

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition"
          >
            Send Message 🚀
          </button>
        </motion.form>
      </div>
    </div>
  );
}
    