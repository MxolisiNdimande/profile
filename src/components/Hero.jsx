import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col items-center justify-center text-center px-4">

      {/* 👤 Profile Image (Bigger + Premium) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-40 h-40 md:w-56 md:h-56 lg:w-64 lg:h-64 mb-6 p-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 shadow-2xl"
      >
        <img
          src="/images/profile.png"
          alt="Mxolisi Ndimande"
          className="w-full h-full object-cover rounded-full"
        />
      </motion.div>

      {/* 👋 Name */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-4xl md:text-5xl font-bold mb-4"
      >
        Mxolisi Ndimande
      </motion.h1>

      {/* 💬 Title */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-gray-400 max-w-xl text-sm md:text-base"
      >
        Full Stack Developer | Computer Systems Engineering Graduate
      </motion.p>

    </section>
  );
}