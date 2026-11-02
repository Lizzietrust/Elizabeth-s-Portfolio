"use client";

import React, { useState } from "react";
import { projects } from "@/constants";
import Image from "next/image";
import ProjectModal from "./ProjectModal";

type Project = (typeof projects)[number];

const primaryBtn =
  "flex-1 inline-flex items-center justify-center h-12 rounded-full bg-gradient-to-r from-[#C17B4D] to-[#A5663C] text-white font-semibold shadow-md transition-all duration-200 hover:from-[#D48B5A] hover:to-[#B87646] focus:outline-none focus:ring-2 focus:ring-[#C17B4D]";

const outlineBtn =
  "flex-1 inline-flex items-center justify-center h-12 rounded-full border border-[#C17B4D] text-[#C17B4D] font-semibold bg-transparent hover:bg-[#C17B4D] hover:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C17B4D]";

const Projects = () => {
  const [selected, setSelected] = useState<Project | null>(null);

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLDivElement>,
    item: Project,
  ) => {
    // Ignore key presses that come from the links inside the card
    if (e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelected(item);
    }
  };

  return (
    <section className="py-12 bg-[#0F172A] px-3 md:px-0" id="projects">
      <h2 className="text-center text-5xl font-bold mb-10 pb-2 text-[#C17B4D] tracking-tight">
        Projects
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 px-2 md:px-12">
        {projects.map((item, i) => (
          <div
            className="group bg-[#1E293B]/80 border border-[#1E293B] shadow-xl rounded-3xl p-6 flex flex-col transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-[#C17B4D] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C17B4D]"
            key={item.id}
            role="button"
            tabIndex={0}
            onClick={() => setSelected(item)}
            onKeyDown={(e) => handleKeyDown(e, item)}
            aria-label={`Show more about ${item.title}`}
          >
            <div className="relative w-full h-56 mb-6 rounded-xl overflow-hidden">
              <Image
                src={item.img}
                alt={item.title || `Project ${i + 1}`}
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                priority={i === 0}
              />
            </div>
            <h3 className="text-center text-2xl font-semibold text-[#F8FAFC] mb-2 min-h-[56px]">
              {item.title}
            </h3>
            <div className="flex flex-wrap gap-2 justify-center mb-2">
              {item.tags?.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-[#C17B4D]/20 text-[#C17B4D] text-xs font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-center text-[#94A3B8] mb-6 flex-1">{item.des}</p>
            <div className="flex gap-4 mt-auto">
              {item?.github ? (
                <a
                  href={item.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={primaryBtn}
                  aria-label={`View ${item.title} on GitHub`}
                  onClick={(e) => e.stopPropagation()}
                >
                  GitHub
                </a>
              ) : item?.dashboard ? (
                <a
                  href={item.dashboard}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={primaryBtn}
                  aria-label={`Open ${item.title} dashboard`}
                  onClick={(e) => e.stopPropagation()}
                >
                  Dashboard
                </a>
              ) : null}
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className={outlineBtn}
                aria-label={`View live demo of ${item.title}`}
                onClick={(e) => e.stopPropagation()}
              >
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
      <ProjectModal
        open={!!selected}
        onClose={() => setSelected(null)}
        project={selected}
      />
    </section>
  );
};

export default Projects;
