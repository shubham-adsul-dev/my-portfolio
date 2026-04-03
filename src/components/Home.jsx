// import { useNavigate } from "react-router-dom";

function Home() {
  // const navigate = useNavigate()
  return (
    <div className="bg-black text-white flex items-center mt-15 justify-center px-6 h-[80vh]">
      <div className="text-center max-w-2xl">

        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            Shubham
          </span>
        </h1>

        <p className="mt-4 text-4xl bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text font-bold">
          Frontend Developer
        </p>

        <p className="mt-6 text-xl">
          I build clean, scalable, modern and responsive web applications.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <a href="#about" className="px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition">
            About Me
          </a>

          <a href="#contact" className="px-6 py-2 border border-blue-500 hover:bg-blue-600 rounded-lg transition">
            Contact
          </a>
        </div>

        <div className="mt-8 flex justify-center gap-6 text-xl text-gray-400">
          <a href="https://github.com/shubham-adsul-dev" target="_blank" className="hover:text-blue-400 transition">GitHub</a>
          <a href="https://www.linkedin.com/in/shubham-adsul-69a168335/" target="_blank" className="hover:text-blue-400 transition">LinkedIn</a>
        </div>

      </div>
    </div>
  );
}

export default Home;
