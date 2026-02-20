import React from "react";
import { projectsData } from "../Mockdata/projectsData";
import { motion } from "framer-motion";


export default function Projects() {
  return (
    <div className="py-20 bg-[#f9fafb]">
      <h1 className="text-center text-4xl font-bold mb-12">
        Featured Projects
      </h1>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto px-6">
        {projectsData.map((project, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl"
          >
            <h2 className="text-xl font-semibold mb-3">{project.title}</h2>
            <p className="text-gray-600 mb-4">{project.desc}</p>

            <p className="text-sm text-red-600 font-medium mb-5">
              {project.tech}
            </p>

            <div className="flex gap-4">
              <a
                href={project.live}
                className="px-4 py-2 bg-red-600 text-white rounded-lg"
              >
                Live Demo
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}