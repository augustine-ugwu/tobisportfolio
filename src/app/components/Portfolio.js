"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { projects } from "./projects";
import { useState } from "react";

const Portfolio = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  const closeModal = () => setActiveVideo(null);

  return (
    <motion.section
      id="portfolio"
      className="relative max-w-4xl mx-auto space-y-4 md:pt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}>
      <h2 className="md:text-3xl text-2xl font-semibold text-white">
        PORTFOLIO
      </h2>

      <div className="grid sm:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white/5 rounded-2xl p-4 border border-white/10 hover:border-white/30 transition">
            {/* Thumbnail with Play Button */}
            <div className="w-full h-56 relative overflow-hidden rounded-xl group">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
              />

              {/* Play button if media is video */}
              {project.mediaLink.endsWith(".mp4") && (
                <button
                  onClick={() => setActiveVideo(project.mediaLink)}
                  className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/60 transition rounded-xl">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-14 w-14 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14.752 11.168l-5.197-3.028A1 1 0 008 9.028v5.944a1 1 0 001.555.832l5.197-3.028a1 1 0 000-1.664z"
                    />
                  </svg>
                </button>
              )}
            </div>

            <h3 className="mt-4 text-lg font-medium text-white">
              {project.title}
            </h3>
            <p className="text-sm text-gray-400 font-medium mb-4">
              {project.description}
            </p>

            {/* Prototype Button */}
            {project.mediaLink && !project.mediaLink.endsWith(".mp4") && (
              <div>
                <a
                  href={project.mediaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center cursor-pointer px-4 py-2 text-sm font-medium rounded-full bg-white text-black hover:bg-gray-100 transition">
                  {project.linkType}
                </a>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Modal for Video Playback */}
      {activeVideo && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={closeModal} // Click outside closes modal
        >
          <div
            className="relative w-full max-w-3xl p-4"
            onClick={(e) => e.stopPropagation()} // Prevent close on video click
          >
            <video
              src={activeVideo}
              controls
              controlsList="nodownload"
              autoPlay
              className="w-full max-h-[80vh] object-contain rounded-xl"
            />

            {/* Better Close Button */}
            <button
              onClick={closeModal}
              className="absolute -top-3 -right-3 bg-white/90 text-black rounded-full p-2 shadow-lg hover:bg-gray-200 transition"
              aria-label="Close video">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      )}
    </motion.section>
  );
};

export default Portfolio;
