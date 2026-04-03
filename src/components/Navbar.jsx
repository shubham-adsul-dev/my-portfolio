import { useState } from "react";
import { Link } from "react-scroll";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-[#1d2b3c] z-50">
      <div className="flex justify-between items-center p-4">
        <h1 className="text-xl font-bold ml-10">Portfolio</h1>

        <div className="hidden md:flex gap-8 mr-10 cursor-pointer">
          <Link to="home" smooth={true} duration={500} className="hover:text-blue-400">Home</Link>
          <Link to="about" smooth={true} duration={500} className="hover:text-blue-400">About</Link>
          <Link to="projects" smooth={true} duration={500} className="hover:text-blue-400">Projects</Link>
          <Link to="contact" smooth={true} duration={500} className="hover:text-blue-400">Contact</Link>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>☰</button>
      </div>

      {open && (
        <div className="md:hidden bg-black flex flex-col items-center gap-4 py-4">
          <Link to="home" smooth={true} duration={500} onClick={() => setOpen(false)}>Home</Link>
          <Link to="about" smooth={true} duration={500} onClick={() => setOpen(false)}>About</Link> 
          <Link to="projects" smooth={true} duration={500} onClick={() => setOpen(false)}>Projects</Link>
          <Link to="contact" smooth={true} duration={500} onClick={() => setOpen(false)}>Contact</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;