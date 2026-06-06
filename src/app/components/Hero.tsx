import { BackgroundBeams } from "./ui/background-beams";
import { FaDownload, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { socialLinks } from "@/constants";

const Hero = () => {
  return (
    <section
      aria-labelledby="hero-title"
      className="py-16 pb-28 relative bg-[#0F172A] min-h-screen flex items-center px-3 md:px-0"
    >
      <BackgroundBeams />
      <div className="flex items-center justify-center flex-col relative z-10">
        <div className="text-center mb-8">
          <p className="text-[#C17B4D] font-medium mb-4 animate-fadeIn">
            Welcome to my portfolio
          </p>
          <h1
            id="hero-title"
            className="md:text-7xl text-4xl text-center leading-tight md:leading-[80px] font-extrabold animate-fadeIn bg-gradient-to-r from-[#C17B4D] via-[#D48B5A] to-[#A5663C] bg-clip-text text-transparent drop-shadow-lg"
          >
            Hello, I&apos;m Elizabeth
            <span className="block text-[#C17B4D] mt-2">
              Frontend Developer
            </span>
          </h1>
        </div>

        <p className="text-center md:w-2/3 mt-7 text-lg text-[#94A3B8] font-medium animate-fadeIn delay-100 leading-relaxed">
          I build delightful digital products utilizing contemporary web
          technologies. Enthusiastic about developing scalable, user friendly,
          and high performing accessible solutions that provide value to
          consumers and drive growth. Focused on React, Next.js, and TypeScript.
        </p>

        <div className="flex items-center justify-center gap-6 mt-8 animate-fadeIn delay-200">
          <div className="flex items-center gap-2 text-[#94A3B8]">
            <div className="w-2 h-2 bg-[#22C55E] rounded-full animate-pulse"></div>
            <span className="text-sm">Available for opportunities</span>
          </div>
        </div>

        <div className="block md:flex items-center justify-center gap-8 mt-12 relative z-10 w-full">
          <a
            href="/assets/Elizabeth-Ohida-Resume.pdf"
            download
            className="flex md:inline-flex items-center justify-center h-12 px-8 rounded-full bg-gradient-to-r from-[#C17B4D] to-[#A5663C] text-white font-semibold shadow-lg transition-all duration-200 hover:from-[#D48B5A] hover:to-[#B87646] hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#C17B4D] text-base gap-2 mb-4 md:mb-0"
            aria-label="Download My Resume"
          >
            Download Resume <FaDownload />
          </a>
          <a
            href="mailto:ohidaelizabeth3@gmail.com"
            className="flex md:inline-flex items-center justify-center h-12 px-8 rounded-full border border-[#C17B4D] text-[#C17B4D] font-semibold bg-transparent hover:bg-[#C17B4D] hover:text-white transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#C17B4D] text-base gap-2"
            aria-label="Send me an email"
          >
            Get In Touch <IoMdMail />
          </a>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-6 mt-12 animate-fadeIn delay-300">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-[#1E293B]/50 border border-[#1E293B] flex items-center justify-center text-[#94A3B8] hover:text-[#C17B4D] hover:border-[#C17B4D] transition-all duration-200 hover:scale-110"
              aria-label={`Visit my ${social.name} profile`}
            >
              {social.icon === "github" && <FaGithub className="text-xl" />}
              {social.icon === "linkedin" && <FaLinkedin className="text-xl" />}
              {social.icon === "twitter" && <FaTwitter className="text-xl" />}
            </a>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 animate-fadeIn delay-400">
          <div className="text-center">
            <div className="text-3xl font-bold text-[#C17B4D]">9+</div>
            <div className="text-sm text-[#94A3B8]">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#C17B4D]">3+</div>
            <div className="text-sm text-[#94A3B8]">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#C17B4D]">100%</div>
            <div className="text-sm text-[#94A3B8]">Client Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#C17B4D]">15+</div>
            <div className="text-sm text-[#94A3B8]">Technologies</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
