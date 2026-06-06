"use client";

import { socialLinks } from "@/constants";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaHeart,
  FaArrowUp,
} from "react-icons/fa";
import { IoMdMail } from "react-icons/io";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0A0F1A] border-t border-[#1E293B]">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-[#C17B4D] mb-4">
              Let&apos;s Connect
            </h3>
            <div className="space-y-3">
              <a
                href="mailto:ohidaelizabeth3@gmail.com"
                className="flex items-center gap-3 text-[#94A3B8] hover:text-[#C17B4D] transition-colors"
              >
                <IoMdMail className="text-lg" />
                <span>ohidaelizabeth3@gmail.com</span>
              </a>
              <p className="flex items-center gap-3 text-[#94A3B8]">
                <span className="w-2 h-2 bg-[#22C55E] rounded-full"></span>
                <span>Available for opportunities</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-[#C17B4D] mb-4">
              Quick Links
            </h3>
            <div className="space-y-2">
              <a
                href="#about"
                className="block text-[#94A3B8] hover:text-[#C17B4D] transition-colors"
              >
                About Me
              </a>
              <a
                href="#skills"
                className="block text-[#94A3B8] hover:text-[#C17B4D] transition-colors"
              >
                Skills
              </a>
              <a
                href="#experience"
                className="block text-[#94A3B8] hover:text-[#C17B4D] transition-colors"
              >
                Experience
              </a>
              <a
                href="#projects"
                className="block text-[#94A3B8] hover:text-[#C17B4D] transition-colors"
              >
                Projects
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xl font-bold text-[#C17B4D] mb-4">Follow Me</h3>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-[#1E293B] border border-[#1E293B] rounded-full flex items-center justify-center text-[#94A3B8] hover:text-[#C17B4D] hover:border-[#C17B4D] transition-all duration-200 hover:scale-110"
                  aria-label={`Visit my ${social.name} profile`}
                >
                  {social.icon === "github" && <FaGithub className="text-xl" />}
                  {social.icon === "linkedin" && (
                    <FaLinkedin className="text-xl" />
                  )}
                  {social.icon === "twitter" && (
                    <FaTwitter className="text-xl" />
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="border-t border-[#1E293B] pt-8 mb-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-[#C17B4D] mb-4">
              Ready to Work Together?
            </h3>
            <p className="text-[#94A3B8] mb-6 max-w-2xl mx-auto">
              I&apos;m passionate about creating exceptional user experiences
              and always excited to take on new challenges. Let&apos;s discuss
              how I can contribute to your next project.
            </p>
            <a
              href="mailto:ohidaelizabeth3@gmail.com?subject=Frontend Developer Opportunity"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#C17B4D] to-[#A5663C] text-white font-semibold rounded-full hover:from-[#D48B5A] hover:to-[#B87646] transition-all duration-200 hover:scale-105"
            >
              Start a Conversation <IoMdMail />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#1E293B] pt-8 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-2 text-[#94A3B8] mb-4 md:mb-0">
            <span>© 2024 Elizabeth Ohida. </span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 bg-[#1E293B] border border-[#1E293B] rounded-full text-[#94A3B8] hover:text-[#C17B4D] hover:border-[#C17B4D] transition-all duration-200"
            aria-label="Scroll to top"
          >
            <span>Back to top</span>
            <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
