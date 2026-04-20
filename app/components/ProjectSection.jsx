"use client";
import React, { useRef } from "react";
import ProjectCard from "./ProjectCard";
import { motion, useInView } from "framer-motion";
import { FaGithub } from "react-icons/fa";

const projectsData = [
  {
    id: 1,
    title: "Fruit Drinks Animation",
    description: "A fresh and vibrant collection of refreshing fruit drinks",
    image: "/Images/fruity.png",
    tag: ["All", "Web"],
    previewUrl: "https://www.behance.net/gallery/232295821/Fruit-Burst-A-Refreshing-Drink-Series",
  },
  {
    id: 2,
    title: "Nutrain",
    description: "A modern nutrition and wellness app designed to make healthy eating simple, enjoyable, and accessible",
    image: "/Images/health.jpeg",
    tag: ["All", "Web"],
    previewUrl: "https://www.behance.net/gallery/232314991/Nutrain-Health-Fitness-App",
  },
  {
    id: 3,
    title: "Pastry Site",
    description: "The design captures warmth, charm, and indulgence of a bakery experience",
    image: "/Images/pastry.jpeg",
    tag: ["All", "Web"],
    previewUrl: "https://www.behance.net/gallery/232298781/Yumlet-Pastry-Site",
  },
  {
    id: 4,
    title: "Kids Crisps Packaging",
    description: "A playful and colorful crisps packaging designed especially for kids",
    image: "/Images/crisps.jpeg",
    tag: ["All", "App"],
    previewUrl: "https://www.behance.net/gallery/232305917/Kids-Crisps-Packaging",
  },
  {
    id: 5,
    title: "Hadithi App",
    description: "An interactive storytelling app that brings African tales to life for children and families",
    image: "/Images/hadithi.jpeg",
    tag: ["All", "App"],
    previewUrl: "https://www.behance.net/gallery/232312521/Hadithi-App",
  },
  {
    id: 6,
    title: "Crisps Packaging Design",
    description: "A bold and playful crisps packaging series designed to stand-out on shelves",
    image: "/Images/depys.jpeg",
    tag: ["All", "App"],
    previewUrl: "https://www.behance.net/gallery/232305917/Kids-Crisps-Packaging",
  },
];

const ProjectSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="projects" className="pt-20 px-6">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
        My Projects
      </h2>

      <div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {projectsData.map((project, index) => (
          <motion.div
            key={project.id}
            variants={cardVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <ProjectCard
              title={
                <div className="flex items-center gap-2">
                  <span>{project.title}</span>
                  {project.githubUrl && project.title !== "Hadithi App" && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-500 hover:text-black transition-colors"
                    >
                      <FaGithub size={16} />
                    </a>
                  )}
                </div>
              }
              description={project.description}
              imgUrl={project.image}
              previewUrl={project.previewUrl}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectSection;