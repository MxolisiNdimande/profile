import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed w-full bg-black/40 p-4 flex justify-between z-50">
      <h1>Mxolisi.dev</h1>

      <div className="space-x-6">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/skills">Skills</Link>   {/* 👈 ADD THIS */}
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}