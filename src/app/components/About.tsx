"use client";

import { InfiniteMovingCards } from "./ui/InfiniteMovingCards";
import { FaReact, FaGithub, FaSass } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { SiTypescript, SiRedux } from "react-icons/si";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";

const About = () => {
  const stacks = [
    {
      name: "JavaScript",
      icon: <IoLogoJavascript className="text-[#F7DC6F]" />,
    },
    { name: "React JS", icon: <FaReact className="text-[#61DAFB]" /> },
    { name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" /> },
    { name: "Next JS", icon: <RiNextjsFill className="text-[#F8FAFC]" /> },
    {
      name: "Tailwind CSS",
      icon: <RiTailwindCssFill className="text-[#06B6D4]" />,
    },
    { name: "Git", icon: <FaGithub className="text-[#F8FAFC]" /> },
    { name: "Sass", icon: <FaSass className="text-[#CC6699]" /> },
    { name: "Redux", icon: <SiRedux className="text-[#764ABC]" /> },
  ];
  return (
    <section id="about" className="py-16 bg-[#0F172A] w-full px-3 md:px-0">
      <h1 className="text-center text-5xl font-bold mb-10 text-[#C17B4D] tracking-tight">
        About Me
      </h1>
      <div className="flex flex-col md:flex-row gap-10 items-center justify-center max-w-5xl mx-auto">
        <div className="flex-1 flex flex-col items-center md:items-start">
          <p className="text-lg text-[#94A3B8] leading-relaxed mb-6 text-center md:text-left">
            With a modern frontend skills set, I develop intricate user
            interfaces considering all user centric performance.
            <br /> <br />
            Alongside an extensive background utilizing hands on experience with
            React.Js, TypeScript, Next.Js, and similar frameworks, I am
            extremely proficient in building responsive, scalable web
            applications. My commitment towards programming efficiency combined
            with my desire for clean structured code ensures efficient and up to
            date webapp.
            <br /> <br />
            My technical considerations as well as fundamental principles
            emphasize seamless interaction as well as high engagement, extending
            to flawless operational versatility. Every project that I am
            involved in puts me in a collaborated atmosphere from where I tend
            to not only learn but get excited to apply other technologies and
            methodologies.
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            {stacks.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1E293B] border border-[#1E293B] shadow hover:shadow-[#C17B4D]/30 transition-all hover:border-[#C17B4D]"
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="text-[#F8FAFC] font-medium">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="h-48 w-48 rounded-full bg-gradient-to-tr from-[#C17B4D] to-[#A5663C] flex items-center justify-center shadow-2xl">
            <span className="text-7xl text-white font-bold">E</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
