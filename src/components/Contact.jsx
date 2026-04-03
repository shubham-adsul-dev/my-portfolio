function Contact() {
  return (
    <div className="bg-black text-white  flex flex-col items-center text-center px-4 h-[85vh] mt-10">

      <h1 className="text-4xl font-bold">Contact Me</h1>

      <p className="mt-10 max-w-md">
        I'm actively looking for frontend developer roles. Feel free to reach out!
      </p>

      <a
        href="mailto:your@email.com"
        className="mt-6 text-blue-400 hover:underline"
      >
        shubhamadsul1000@gmail.com
      </a>

      <div className="flex gap-6 mt-10">
        <a
          href="https://github.com/shubham-adsul-dev" target="_blank"
          className="px-6 py-2 rounded bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:scale-105 transition shadow-lg"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/shubham-adsul-69a168335/" target="_blank"
          className="px-6 py-2 rounded bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:scale-105 transition shadow-lg"
        >
          LinkedIn
        </a>
      </div>

    </div>
  );
}

export default Contact;