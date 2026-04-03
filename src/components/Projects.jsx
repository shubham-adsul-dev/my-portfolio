export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Portfolio Website",
      points: [
        "Built using React and Tailwind CSS",
        "Fully responsive design",
        "Clean and modern UI",
      ],
      link: "https://github.com/shubham-adsul-dev?tab=repositories",
    },
  ];

  return (
    <div className="py-10 px-6 bg-black text-white flex flex-col items-center h-[85vh]">
      
      <h1 className="text-4xl font-bold mb-10">Projects</h1>

      <div className="w-full max-w-md">
        {projects.map((project) => (
          <div
            key={project.id}
            className="border border-gray-700 p-6 rounded-xl hover:shadow-lg hover:-translate-y-1 transition"
          >
            <h2 className="text-xl font-semibold mb-4">{project.title}</h2>
            <ul className="list-disc list-inside  mb-4 space-y-4">
              {project.points.map((point, index) => (
                <li key={index} className="inside">{point}</li>
              ))}
            </ul>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              View Code
            </a>
          </div>
        ))}
      </div>

    </div>
  );
}