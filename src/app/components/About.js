// src/app/components/About.js
"use client";

import { motion } from "framer-motion";
import {
  GithubIcon,
  TwitterIcon,
  Mail,
  LinkedinIcon,
  InstagramIcon,
} from "lucide-react";

const textFade = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const About = () => {
  const paragraphs = [
    `I'm Tobiloba, a visual design specialist dedicated to crafting immersive and impactful digital experiences for forward-thinking brands.  
I specialize in high-end graphic design, motion graphics, video editing and UI design, leveraging tools like Premiere Pro, Photoshop, Illustrator, and Figma. My expertise lies in transforming complex ideas into visually stunning, brand-defining solutions, from luxury branding and dynamic animations to interactive UI layouts. Whether it's 3D modeling, motion graphics, or brand identity design, I deliver premium, detail-driven designs that elevate brands and captivate audiences.`,
  ];

  return (
    <motion.section
      id="about"
      className="relative z-10 max-w-6xl md:px-6 mx-auto text-white md:pt-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}>
      <motion.h2
        className="text-white text-2xl md:text-4xl font-medium tracking-tight mb-10 relative inline-block after:content-[''] after:block after:h-1 after:w-16 after:mt-3 after:bg-purple-500 text-center md:text-left"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ fontFamily: "Gambarino" }}>
        Meet Tobiloba
      </motion.h2>

      <div className="flex flex-col md:flex-row items-center md:items-start gap-12 text-center md:text-left">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="shrink-0">
          <img
            src="/images/profile_img.jpg"
            alt="ISREAL TOBILOBA ADENIJI"
            className="w-40 h-40 md:w-56 md:h-56 object-cover rounded-full shadow-lg"
          />
        </motion.div>

        {/* Text + Social Links */}
        <div className="flex-1 space-y-6">
          {paragraphs.map((text, i) => (
            <motion.p
              key={i}
              className="leading-relaxed text-lg md:text-xl text-white"
              custom={i}
              variants={textFade}>
              {text}
            </motion.p>
          ))}

          {/* Social Links */}
          <div className="flex justify-center md:justify-start gap-6 pt-4">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition"
              aria-label="LinkedInIcon">
              <LinkedinIcon size={24} />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition"
              aria-label="InstagramIcon">
              <InstagramIcon size={24} />
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
