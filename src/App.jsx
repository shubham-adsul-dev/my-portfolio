import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Projects from "./components/Projects";

export default function App() {
  return (
    <div className="bg-black text-white">
      <Navbar />
      <div id="home" className="pt-10"><Home /></div>
      <div id="about" className="pt-10"><About /></div>
      <div id="projects" className="pt-10"><Projects /></div>
      <div id="contact" className="pt-10"><Contact /></div>
    </div>
  );
}