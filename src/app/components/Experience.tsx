"use client";

import { experience } from "@/constants";
import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaExternalLinkAlt,
} from "react-icons/fa";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-16 bg-gradient-to-b from-[#0A0F1A] to-[#0F172A] w-full"
    >
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 text-[#C17B4D] tracking-tight">
            Professional Experience
          </h1>
          <p className="text-[#94A3B8] max-w-2xl mx-auto">
            My journey in frontend development, from learning the fundamentals
            to delivering production-ready applications.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-[#C17B4D] to-[#A5663C] block md:hidden"></div>

          <div className="space-y-12">
            {experience.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } flex-col md:gap-8`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-[#C17B4D] rounded-full border-4 border-[#0F172A] z-10 block md:hidden"></div>

                {/* Content */}
                <div
                  className={`flex-1 ${
                    index % 2 === 0 ? "md:pr-0" : "md:pl-0"
                  } ml-12 md:ml-0`}
                >
                  <div className="bg-[#1E293B]/50 border border-[#1E293B] rounded-2xl p-6 hover:border-[#C17B4D] transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-[#C17B4D] mb-1">
                          {job.title}
                        </h3>
                        <p className="text-lg text-[#F8FAFC] font-medium">
                          {job.company}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-[#94A3B8] text-sm mt-2 md:mt-0">
                        <FaCalendarAlt />
                        <span>{job.period}</span>
                      </div>
                    </div>

                    <p className="text-[#94A3B8] mb-6 leading-relaxed">
                      {job.description}
                    </p>

                    {/* Achievements */}
                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-[#C17B4D] mb-3">
                        Key Achievements:
                      </h4>
                      <ul className="space-y-2">
                        {job.achievements.map((achievement, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-[#94A3B8]"
                          >
                            <div className="w-2 h-2 bg-[#C17B4D] rounded-full mt-2 flex-shrink-0"></div>
                            <span className="leading-relaxed">
                              {achievement}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-lg font-semibold text-[#C17B4D] mb-3">
                        Technologies Used:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {job.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-[#C17B4D]/10 text-[#C17B4D] text-sm rounded-full border border-[#C17B4D]/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-[#C17B4D]/10 to-[#A5663C]/10 border border-[#C17B4D]/30 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-[#C17B4D] mb-4">
              Ready for New Challenges
            </h3>
            <p className="text-[#94A3B8] mb-6 max-w-2xl mx-auto">
              I&apos;m actively seeking opportunities to contribute to
              innovative projects and grow as a frontend developer. Let&apos;s
              discuss how I can add value to your team.
            </p>
            <a
              href="mailto:ohidaelizabeth3@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#C17B4D] to-[#A5663C] text-white font-semibold rounded-full hover:from-[#D48B5A] hover:to-[#B87646] transition-all duration-200 hover:scale-105"
            >
              Let&apos;s Connect <FaExternalLinkAlt className="text-sm" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
