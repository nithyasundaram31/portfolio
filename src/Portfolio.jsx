import React, { useState } from 'react';
import {
  Moon,
  Sun,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Download,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import {
  SiReact,
  SiNodedotjs,
  SiJavascript,
  SiTailwindcss,
  SiMongodb,
  SiHtml5,
  SiCss3,
  SiRedux,
} from 'react-icons/si';

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const skills = [
    { name: 'React', icon: <SiReact size={45} className="text-blue-500" /> },
    { name: 'Node.js', icon: <SiNodedotjs size={45} className="text-green-600" /> },
    { name: 'JavaScript', icon: <SiJavascript size={45} className="text-yellow-400" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss size={45} className="text-teal-400" /> },
    { name: 'MongoDB', icon: <SiMongodb size={45} className="text-green-700" /> },
    { name: 'HTML5', icon: <SiHtml5 size={45} className="text-orange-600" /> },
    { name: 'CSS3', icon: <SiCss3 size={45} className="text-blue-600" /> },
    { name: 'Redux', icon: <SiRedux size={45} className="text-purple-600" /> },
  ];

  const projects = [
    {
      title: 'Online Assessment Platform',
      description:
        'A full-stack platform for creating and taking exams securely. Features role-based authentication, submission tracking, and real-time results.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
      image: '/oap.png',
      github: 'https://github.com/nithyasundaram31/online-assessment-platform-project',
      live: 'https://resilient-brioche-1cb6d6.netlify.app',
    },
    {
      title: 'Skill Share Resource Platform',
      description:
        'A full-stack MERN app where users can learn from videos, PDFs, and blogs, while sharing and bookmarking educational resources securely.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux'],
      image: '/skill-share.png',
      github: 'https://github.com/nithyasundaram31/skill-share-project',
      live: 'https://kaleidoscopic-kringle-97caed.netlify.app/',
    },
    {
      title: 'Book Library',
      description:
        'A full-stack MERN Book Library app where admins add books with categories, and users can browse and view each book’s full description securely.',
      tech: ['React', 'Express', 'Node.js', 'MongoDB', 'Redux'],
      image: '/book-library.png',
      github: 'https://github.com/nithyasundaram31/book-Library',
      live: 'https://roaring-wisp-c91833.netlify.app',
    },
  ];

  return (
    <div
      className={`min-h-screen w-full overflow-x-hidden transition-colors duration-300 ${
        darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'
      }`}
    >
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 w-full z-50 border-b backdrop-blur-md transition-colors duration-300 ${
          darkMode ? 'bg-gray-900/80 border-gray-700' : 'bg-white/80 border-gray-200'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Nithya S
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6">
              <a href="#home" className="hover:text-blue-600 transition-colors">
                Home
              </a>
              <a href="#about" className="hover:text-blue-600 transition-colors">
                About
              </a>
              <a href="#skills" className="hover:text-blue-600 transition-colors">
                Skills
              </a>
              <a href="#projects" className="hover:text-blue-600 transition-colors">
                Projects
              </a>
              <a href="#contact" className="hover:text-blue-600 transition-colors">
                Contact
              </a>

              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-full transition-colors ${
                  darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center space-x-2">
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-full transition-colors ${
                  darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              <button onClick={toggleMenu} className="p-2">
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown */}
          {menuOpen && (
            <div
              className={`md:hidden pb-4 flex flex-col space-y-4 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}
            >
              <a href="#home" onClick={closeMenu} className="hover:text-blue-600 transition-colors">
                Home
              </a>
              <a href="#about" onClick={closeMenu} className="hover:text-blue-600 transition-colors">
                About
              </a>
              <a href="#skills" onClick={closeMenu} className="hover:text-blue-600 transition-colors">
                Skills
              </a>
              <a href="#projects" onClick={closeMenu} className="hover:text-blue-600 transition-colors">
                Projects
              </a>
              <a href="#contact" onClick={closeMenu} className="hover:text-blue-600 transition-colors">
                Contact
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="pt-24 pb-16 w-full overflow-x-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-10 sm:py-16">
            <img
              src="/nithya.png"
              alt="Nithya"
              className="w-24 h-24 sm:w-32 sm:h-32 rounded-full mx-auto mb-6 ring-4 ring-blue-500/20 object-cover"
            />

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
              I'm{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Nithya
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-blue-600 font-semibold mb-6">
              Full-Stack Developer
            </p>

            <p
              className={`text-base sm:text-lg max-w-2xl mx-auto mb-8 px-2 ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              Passionate web developer focused on building innovative and scalable
              applications. I specialize in crafting clean, efficient, and maintainable
              code using modern web technologies.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <a
                href="/Nithya-Resume.pdf"
                download="Nithya-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 sm:px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <Download size={20} />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto px-6 sm:px-8 py-3 rounded-full font-semibold border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1 text-center"
              >
                Contact
              </a>
            </div>

            <div className="flex justify-center gap-6 mt-8">
              <a
                href="https://github.com/nithyasundaram31"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition-colors transform hover:scale-110"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/nithya-s-49899b2a1"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition-colors transform hover:scale-110"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:nithyasundaram31@gmail.com"
                className="hover:text-blue-600 transition-colors transform hover:scale-110"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className={`py-16 sm:py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              About <span className="text-blue-600">Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 items-center">
            <div className="flex justify-center md:justify-start">
              <img
                src="/about.jpeg"
                alt="Developer workspace"
                className="w-52 h-52 sm:w-64 sm:h-64 rounded-full shadow-2xl object-cover"
              />
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-6">
                MERN Stack Developer with Passion for Building Web Solutions
              </h3>

              <p className={`text-base sm:text-lg mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                I'm Nithya, a dedicated full-stack developer specializing in the MERN
                stack (MongoDB, Express.js, React, and Node.js). With a strong foundation
                in both frontend and backend technologies, I create seamless, responsive,
                and scalable web applications.
              </p>

              <p className={`text-base sm:text-lg mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                I started exploring web development out of curiosity about how websites are
                built, and it quickly became a passion for creating interactive and seamless
                digital experiences. I focus on building clean, efficient solutions that are
                both functional and enjoyable to use.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h4 className="font-semibold text-blue-600">Frontend Focus</h4>
                  <p className={`text-sm mt-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    JavaScript, React.js, Redux, HTML, CSS, Tailwind CSS
                  </p>
                </div>

                <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h4 className="font-semibold text-blue-600">Backend Focus</h4>
                  <p className={`text-sm mt-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Node.js, Express, MongoDB, RESTful APIs
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-16 sm:py-20 w-full overflow-x-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              My <span className="text-blue-600">Skills</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
            <p className={`text-base sm:text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Technologies I use to build modern and scalable web applications.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {skills.map((skill, index) => (
              <div
                key={index}
                className={`w-full max-w-full p-5 sm:p-6 rounded-2xl text-center transition-all duration-300 hover:scale-105 cursor-pointer ${
                  darkMode
                    ? 'bg-gray-800 hover:bg-gray-700 shadow-lg'
                    : 'bg-white hover:bg-gray-50 shadow-lg hover:shadow-xl'
                }`}
              >
                <div className="flex justify-center mb-4">{skill.icon}</div>
                <h3 className="font-bold text-sm sm:text-base lg:text-lg">{skill.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className={`py-16 sm:py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              My <span className="text-blue-600">Projects</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
            <p className={`text-base sm:text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Here are some of my recent projects showcasing my skills and expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`w-full max-w-full overflow-hidden rounded-2xl transition-all duration-300 hover:scale-[1.02] ${
                  darkMode
                    ? 'bg-gray-700 shadow-lg hover:shadow-xl'
                    : 'bg-gray-50 shadow-lg hover:shadow-xl'
                }`}
              >
                <div className={`h-52 w-full ${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold mb-3">{project.title}</h3>

                  <p className={`text-sm mb-4 leading-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className={`px-3 py-1 text-xs rounded-full ${
                          darkMode
                            ? 'bg-blue-900 text-blue-200'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      <Github size={16} />
                      <span className="text-sm">Code</span>
                    </a>

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      <ExternalLink size={16} />
                      <span className="text-sm">Live Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 sm:py-20 w-full overflow-x-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Get In <span className="text-blue-600">Touch</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
            <p className={`text-base sm:text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Feel free to reach out for collaborations or just a friendly hello.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold">Location</h3>
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Chennai, India</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className={`break-all ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    nithyasundaram31@gmail.com
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors ${
                  darkMode
                    ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
              />

              <input
                type="email"
                placeholder="Your Email"
                className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors ${
                  darkMode
                    ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
              />

              <textarea
                rows={5}
                placeholder="Your Message"
                className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors resize-none ${
                  darkMode
                    ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
              ></textarea>

              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all transform hover:-translate-y-1">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className={`py-8 border-t ${
          darkMode
            ? 'bg-gray-800 border-gray-700'
            : 'bg-white border-gray-200'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
            © {new Date().getFullYear()} Nithya. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;