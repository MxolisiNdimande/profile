import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      name: "Interactive Tourism Platform",
      description:
        "A platform showcasing tourist destinations, route planning, and accommodation options.",
      github: "https://github.com/MxolisiNdimande/tourism-project",
      demo: "#",
      
      tech: ["React", "Node.js", "PostgreSQL"],
    },
    {
      name: "Library Management System",
      description:
        "Full-stack system for managing books, users, and borrowing operations with API integration.",
      github: "https://github.com/MxolisiNdimande/library-system",
      demo: "#",
      
      tech: ["React", "Express", "PostgreSQL"],
    },
    {
      name: "ESP8266 Smart Car",
      description:
        "IoT-based smart car controlled remotely via mobile application using ESP8266.",
      github: "https://github.com/MxolisiNdimande/esp8266-car",
      demo: "#",
      
      tech: ["IoT", "C++", "WiFi"],
    },
    {
      name: "Task Manager App",
      description:
      "A full-stack task management application that allows users to create, update, and delete tasks, with a clean and user-friendly interface.",
      github: "https://github.com/MxolisiNdimande/task-manager", // update if needed
      demo: "#", // add live link if you have one
      //image: "/images/task.png",
      tech: ["React", "Node.js", "Express", "PostgreSQL"]
}
  ];

  return (
    <section className="p-20 bg-gray-900 text-center">
      
      {/* 🔥 Section Animation */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl font-bold mb-12">
          Featured Projects
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg"
          >

            

            <div className="p-6 text-left">

              {/* 📌 Title */}
              <h3 className="text-xl font-semibold mb-2">
                {project.name}
              </h3>

              {/* 📝 Description */}
              <p className="text-gray-400 text-sm mb-4">
                {project.description}
              </p>

              {/* 🧠 Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-gray-700 px-2 py-1 rounded text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* 🔗 Buttons */}
              <div className="flex gap-4">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm bg-white text-black px-3 py-1 rounded hover:scale-105 transition"
                >
                  GitHub
                </a>

                {project.demo !== "#" && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm border px-3 py-1 rounded hover:bg-white hover:text-black transition"
                  >
                    Live Demo
                  </a>
                )}

              </div>

            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}