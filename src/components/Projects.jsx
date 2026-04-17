export default function Projects() {
  const projects = [
    {
      name: "Interactive Tourism Platform",
      description:
        "A platform showcasing tourist destinations, route planning, and accommodation options.",
      github: "https://github.com/MxolisiNdimande/tourism-project",
      demo: "#", // replace with live link if available
      image: "/images/tourism.png",
      tech: ["React", "Node.js", "PostgreSQL"],
    },
    {
      name: "Library Management System",
      description:
        "Full-stack system for managing books, users, and borrowing operations with API integration.",
      github: "https://github.com/MxolisiNdimande/library-system",
      demo: "#",
      image: "/images/library.png",
      tech: ["React", "Express", "PostgreSQL"],
    },
    {
      name: "ESP8266 Smart Car",
      description:
        "IoT-based smart car controlled remotely via mobile application using ESP8266.",
      github: "https://github.com/MxolisiNdimande/esp8266-car",
      demo: "#",
      image: "/images/car.png",
      tech: ["IoT", "C++", "WiFi"],
    },
  ];

  return (
    <section className="p-20 bg-gray-900 text-center">
      <h2 className="text-4xl font-bold mb-12">Featured Projects</h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
          >
            {/* 🖼️ Project Image */}
            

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

              {/* 🔗 Links */}
              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm underline hover:text-white"
                >
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm underline hover:text-white"
                >
                
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}