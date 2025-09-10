// src/app/components/Experience.js
"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    role: "Brand Strategist - Patoosh Café Kano",
    period: "April 2025 - Present",
    description:
      "Led the development of a comprehensive brand identity system, including logo, typography, and visual guidelines tailored to Patoosh Café's cultural and urban appeal. Designed and launched the official Brand Identity to standardize communication across digital and physical touchpoints. Worked closely with management to align brand messaging with customer experience, driving consistency in marketing campaigns, in-store visuals, and social media presence.",
  },
  {
    role: "Creative Director - Demand Point Skills and Services",
    period: "Jan 2024 - Mar 2025",
    description:
      "Joined initially to craft high-end UI designs for their mobile app, later expanded to delivering premium visual content, motion graphics, and 3D assets for digital campaigns. Currently leading creative direction on branding and interactive design solutions.",
  },
  {
    role: "Creative Designer - Pollcraft, Nigeria",
    period: "Oct 2022 - Feb 2023",
    description:
      "Designed engaging visual assets and motion graphics to enhance voter interaction platforms. Collaborated with stakeholders to align on creative strategies, delivering sleek UI layouts and immersive animations for web and mobile interfaces.",
  },
  {
    role: "Lead Visual Designer - Mercado, Kano",
    period: "Nov 2019 - Aug 2022",
    description:
      "Directed branding initiatives and high-end design projects for multiple clients. Delivered 3D product visualizations, marketing graphics, and motion assets that elevated brand presence. Spearheaded design optimizations that improved user engagement by 15%.",
  },
  {
    role: "Design Intern - Aptech, Kano",
    period: "Sep 2018 - Aug 2019",
    description:
      "Developed visually appealing layouts and UI components using design tools like Photoshop and Illustrator. Assisted in creating branding materials and learned foundational principles of motion graphics and 3D visualization.",
  },
];

const Experience = () => {
  return (
    <motion.section
      id="experience"
      className="relative max-w-4xl mx-auto space-y-10 text-gray-300 pt-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}>
      <h2 className="text-3xl md:text-3xl font-semibold text-white uppercase mb-6 pb-2">
        Experience
      </h2>

      <div className="space-y-8">
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            whileHover={{
              scale: 1.02,
              backgroundColor: "rgba(128, 90, 213, 0.1)",
            }}
            transition={{ type: "spring", stiffness: 300 }}
            className="border-l-4 border-purple-500 pl-4 py-4 px-3 rounded-md hover:shadow-lg cursor-pointer duration-200">
            <h3 className="text-xl font-semibold text-white">{exp.role}</h3>
            <p className="text-sm text-gray-400 mb-2">{exp.period}</p>
            <p className="text-gray-300 leading-relaxed">{exp.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Experience;
