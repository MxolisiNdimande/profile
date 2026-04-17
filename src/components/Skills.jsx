export default function Skills() {
  const skills = {
    Frontend: ["React", "HTML", "CSS", "JavaScript","TypeScript", "Tailwind CSS"],
    Backend: ["Node.js", "Express.js", "Python", "REST APIs", "JWT Authentication"],
    Database: ["PostgreSQL", "SQL"],
    "Tools & Platforms": ["Git", "GitHub", "VS Code","Postman"]
  };

  return (
    <section id="skills" className="p-20 text-center">
      <h2 className="text-3xl font-bold mb-10">Skills</h2>

      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {Object.entries(skills).map(([category, items]) => (
          <div
            key={category}
            className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition"
          >
            <h3 className="text-xl font-semibold mb-4">{category}</h3>

            <div className="flex flex-wrap justify-center gap-2">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="bg-gray-700 px-3 py-1 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}