function About() {
  return (
    <section id="about" className="min-h-screen px-4 md:px-20 py-1 text-white flex flex-col justify-center">
      <h2 className="text-4xl font-bold mb-6 flex justify-center">About Me</h2>

      <p className="mb-4">
        Hi, I'm Shubham, a Frontend Developer with 4+ years of experience at TCS
      
      </p>

      <p className="mb-8">
        I create clean, scalable, and efficient web solutions.
        I focus on usability, performance, and accessibility to deliver the best experience to users.
        I enjoy collaborating with teams and turning ideas into interactive web interfaces.
      </p>

      <h3 className="text-2xl font-semibold mb-4">4+ Years at TCS</h3>
      <ul className="list-disc list-inside mb-8">
        <li>Built and maintained multiple enterprise web applications using React and Redux</li>
        <li>Implemented responsive UI designs using modern frontend techniques</li>
        <li>Worked closely with backend teams to integrate APIs and dynamic data rendering</li>
        <li>Optimized web performance and accessibility for large-scale applications</li>
      </ul>

      <h3 className="text-2xl font-semibold mb-4">Skills / Technologies</h3>

      <div className="mb-4">
        <h4 className="text-xl font-medium mb-2">Languages</h4>
        <div className="flex flex-wrap gap-3">
          <span className="px-4 py-1 bg-orange-600 rounded-lg hover:bg-orange-500 transition cursor-default h-8">JavaScript</span>
          <span className="px-4 py-1 bg-orange-600 rounded-lg hover:bg-orange-500 transition cursor-default h-8">HTML</span>
          <span className="px-4 py-1 bg-orange-600 rounded-lg hover:bg-orange-500 transition cursor-default h-8">CSS</span>
        </div>
      </div>

      <div className="mb-4">
        <h4 className="text-xl font-medium mb-2">Frameworks / Libraries</h4>
        <div className="flex flex-wrap gap-3">
          <span className="px-4 py-1 bg-blue-600 rounded-lg hover:bg-blue-500 transition cursor-default h-8">React</span>
          <span className="px-4 py-1 bg-blue-600 rounded-lg hover:bg-blue-500 transition cursor-default h-8">Redux</span>
          <span className="px-4 py-1 bg-blue-600 rounded-lg hover:bg-blue-500 transition cursor-default h-8">Tailwind CSS</span>
          <span className="px-4 py-1 bg-blue-600 rounded-lg hover:bg-blue-500 transition cursor-default h-8">Lit</span>
          <span className="px-4 py-1 bg-blue-600 rounded-lg hover:bg-blue-500 transition cursor-default h-8">Web Components</span>
        </div>
      </div>

      <div className="mb-4">
        <h4 className="text-xl font-medium mb-2">Tools</h4>
        <div className="flex flex-wrap gap-3">
          <span className="px-4 py-1 bg-green-500 rounded-lg hover:bg-gray-700 transition cursor-default h-8">Git</span>
          <span className="px-4 py-1 bg-green-500 rounded-lg hover:bg-gray-700 transition cursor-default h-8">GitHub</span>
          <span className="px-4 py-1 bg-green-500 rounded-lg hover:bg-gray-700 transition cursor-default h-8">VSCode</span>
        </div>
      </div>
    </section>

  );
}

export default About;

