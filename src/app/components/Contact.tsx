"use client";

import React, { useState } from "react";
import { FaPhone } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";

const EMAIL = "ohidaelizabeth3@gmail.com";

const inputClass =
  "w-full px-4 py-3 bg-[#1E293B] border border-[#1E293B] rounded-lg text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#C17B4D] transition-colors";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // browser has already validated required/type=email

    const subject = encodeURIComponent(
      `Frontend Developer Inquiry from ${formData.name.trim()}`,
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`,
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      className="py-16 bg-gradient-to-b from-[#0A0F1A] to-[#0F172A] w-full px-3 md:px-0"
      id="contact"
    >
      <div className="max-w-4xl mx-auto md:px-4">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4 text-[#C17B4D] tracking-tight">
            Let&apos;s Work Together
          </h2>
          <p className="text-[#94A3B8] max-w-2xl mx-auto">
            I&apos;m always excited to discuss new opportunities and collaborate
            on interesting projects. Whether you have a specific project in mind
            or just want to connect, I&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="bg-[#1E293B]/50 border border-[#1E293B] rounded-2xl p-4 md:p-8">
            <h3 className="text-2xl font-bold text-[#C17B4D] mb-6">
              Get In Touch
            </h3>
            <div className="space-y-6">
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-4 text-lg text-[#F8FAFC] hover:text-[#C17B4D] transition-colors font-medium group"
                aria-label="Send me an email"
              >
                <div className="w-12 h-12 bg-[#C17B4D]/20 border border-[#C17B4D]/30 rounded-full flex items-center justify-center group-hover:bg-[#C17B4D]/30 transition-colors">
                  <IoMdMail className="text-xl text-[#C17B4D]" />
                </div>
                <div>
                  <div className="font-semibold">Email</div>
                  <div className="text-[#94A3B8] break-all">{EMAIL}</div>
                </div>
              </a>
              <a
                href="tel:+2349033225875"
                className="flex items-center gap-4 text-lg text-[#F8FAFC] hover:text-[#C17B4D] transition-colors font-medium group"
                aria-label="Call me"
              >
                <div className="w-12 h-12 bg-[#C17B4D]/20 border border-[#C17B4D]/30 rounded-full flex items-center justify-center group-hover:bg-[#C17B4D]/30 transition-colors">
                  <FaPhone className="text-xl text-[#C17B4D]" />
                </div>
                <div>
                  <div className="font-semibold">Phone</div>
                  <div className="text-[#94A3B8]">+234 903 322 5875</div>
                </div>
              </a>
            </div>
          </div>

          {/* Quick Contact Form */}
          <div className="bg-[#1E293B]/50 border border-[#1E293B] rounded-2xl p-4 md:p-8">
            <h3 className="text-2xl font-bold text-[#C17B4D] mb-6">
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[#F8FAFC] text-sm font-medium mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  className={inputClass}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[#F8FAFC] text-sm font-medium mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  className={inputClass}
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[#F8FAFC] text-sm font-medium mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className={`${inputClass} resize-none`}
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="submit"
                className="block w-full text-center px-6 py-3 bg-gradient-to-r from-[#C17B4D] to-[#A5663C] text-white font-semibold rounded-lg hover:from-[#D48B5A] hover:to-[#B87646] transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#C17B4D]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Availability Status */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-full">
            <div className="w-3 h-3 bg-[#22C55E] rounded-full animate-pulse"></div>
            <span className="text-[#22C55E] font-medium">
              Available for new opportunities
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
