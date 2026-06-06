"use client";

import { testimonials } from "@/constants";
import { motion } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="py-16 bg-gradient-to-b from-[#0F172A] to-[#0A0F1A] w-full"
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
            What People Say
          </h1>
          <p className="text-[#94A3B8] max-w-2xl mx-auto">
            Feedback from colleagues, clients, and mentors about my work and
            collaboration style.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="bg-[#1E293B]/50 border border-[#1E293B] rounded-2xl p-6 h-full hover:border-[#C17B4D] transition-all duration-300 hover:shadow-xl hover:shadow-[#C17B4D]/10">
                {/* Quote Icon */}
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-[#C17B4D] rounded-full flex items-center justify-center">
                  <FaQuoteLeft className="text-white text-sm" />
                </div>

                {/* Rating Stars */}
                <div className="flex gap-1 mb-4 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-[#C17B4D] text-sm" />
                  ))}
                </div>

                {/* Testimonial Content */}
                <blockquote className="text-[#94A3B8] leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.content}&rdquo;
                </blockquote>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  <div>
                    <h4 className="font-semibold text-[#F8FAFC]">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-[#94A3B8]">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Social Proof */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-[#C17B4D]/10 to-[#A5663C]/10 border border-[#C17B4D]/30 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-[#C17B4D] mb-4">
              Trusted by Developers & Designers
            </h3>
            <p className="text-[#94A3B8] mb-6 max-w-2xl mx-auto">
              I&apos;ve collaborated with various professionals across different
              industries, consistently delivering high-quality results and
              maintaining strong working relationships.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-[#94A3B8]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#22C55E] rounded-full"></div>
                <span>100% Project Completion Rate</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#22C55E] rounded-full"></div>
                <span>On-Time Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#22C55E] rounded-full"></div>
                <span>Client Satisfaction</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
