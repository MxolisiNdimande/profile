export default function Hero() {
  return (
    <section className="h-screen flex flex-col items-center justify-center text-center px-4">
      
      {/* 👤 Profile Image */}
      <div className="w-80 h-80 mb-8">
        <img
          src="/images/profile.png"
          alt="Mxolisi"
          className="w-full h-full object-cover rounded-full border-4 border-white shadow-lg"
        />
      </div>

      {/* 👋 Text */}
      <h1 className="text-5xl font-bold mb-4">
        Mxolisi Ndimande
      </h1>

      <p className="text-gray-400 text-lg">
        Full Stack Developer | Computer Systems Engineering Graduate

        I recently completed my internship at Jumpstart Your Career, where I gained hands-on experience building real-world web applications.

        I am passionate about developing scalable systems, user-friendly interfaces, and solving real-world problems through technology.
      </p>
    </section>
  );
}