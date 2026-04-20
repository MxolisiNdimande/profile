import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      className="p-20 text-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      
      <section className="p-20 bg-gray-950 text-center">
  <h2 className="text-4xl font-bold mb-10">About</h2>

  <div className="max-w-3xl mx-auto text-gray-400 space-y-6 leading-relaxed text-lg">

    <p>
      I am a Computer Systems Engineering graduate with a strong foundation in software development and problem-solving.
    </p>

    <p>
      I recently completed my internship at Jumpstart Your Career, where I gained practical experience building real-world applications and working with modern web technologies.
    </p>

    <p>
      My technical skills include HTML, CSS, JavaScript, React, and TypeScript, as well as backend data management using MySQL and PostgreSQL.
    </p>

    <p>
      I enjoy developing systems that solve real-world problems while focusing on performance, scalability, and user experience.
    </p>

    <p>
      I am continuously expanding my knowledge in modern web development, software engineering practices, and scalable system design, and I am open to opportunities to grow and contribute in the tech industry.
    </p>

  </div>
</section>
    </motion.section>
  );
}