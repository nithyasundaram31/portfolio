import React, { useState } from 'react';
import { Moon, Sun, Github, Linkedin, Mail, MapPin, Download, ExternalLink } from 'lucide-react';
import { SiReact, SiNodedotjs, SiJavascript, SiTailwindcss, SiMongodb, SiHtml5, SiCss3, SiRedux } from 'react-icons/si';

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const skills = [
    { name: "React", icon: <SiReact size={50} className="text-blue-500" /> },
    { name: "Node.js", icon: <SiNodedotjs size={50} className="text-green-600" /> },
    { name: "JavaScript", icon: <SiJavascript size={50} className="text-yellow-400" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss size={50} className="text-teal-400" /> },
    { name: "MongoDB", icon: <SiMongodb size={50} className="text-green-700" /> },
    { name: "HTML5", icon: <SiHtml5 size={50} className="text-orange-600" /> },
    { name: "CSS3", icon: <SiCss3 size={50} className="text-blue-600" /> },
    { name: "Redux", icon: <SiRedux size={50} className="text-purple-600" /> },
  ];

  const projects = [
    {
      title: 'Online Assessment Platform',
      description: 'A full-stack platform for creating and taking exams securely. Features role-based authentication, submission tracking, and real-time results.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB','Tailwind CSS'],
      image:  <img src="/oap.png" alt="online assessment platform"   className="h-60 w-full"  />,
      github: 'https://github.com/nithyasundaram31/online-assessment-platform-project',
      live: 'https://resilient-brioche-1cb6d6.netlify.app'
    },
    {
      title: 'Skill Share Resource Platform',
      description: 'A full-stack MERN app where users can learn from videos, PDFs, and blogs, while sharing and bookmarking educational resources securely.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB','Redux'],
      image: <img src="/skill share.png" alt="skill-share resource platform"   className="h-60 w-full" />,
      github: 'https://github.com/nithyasundaram31/skill-share-project',
      live: 'https://adorable-halva-88fe8b.netlify.app'
    },
    {
      title: 'Book-Library',
      description: 'A full-stack MERN Book Library app where admins add books with categories, and users can browse and view each book’s full description securely.',
      tech: ['React', 'Express', 'Node.js', 'MongoDB', 'Redux' ],
      image: <img src="/book-library.png" alt="Book-Library" className="h-60 w-full" />,
      github: 'https://github.com/nithyasundaram31/book-Library',
      live: 'https://roaring-wisp-c91833.netlify.app'
    }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'
    }`}>
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 backdrop-blur-md transition-colors duration-300 ${
        darkMode ? 'bg-gray-900/80 border-gray-700' : 'bg-white/80 border-gray-200'
      } border-b`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
             Nithya S
            </div>
            <div className="flex items-center space-x-6">
              <a href="#home" className="hover:text-blue-600 transition-colors">Home</a>
              <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
              <a href="#skills" className="hover:text-blue-600 transition-colors">Skills</a>
              <a href="#projects" className="hover:text-blue-600 transition-colors">Projects</a>
              <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-full transition-colors ${
                  darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <div className="mb-8">
              <img
                src="/nithya.png"
                alt="Nithya"
                className="w-32 h-32 rounded-full mx-auto mb-6 ring-4 ring-blue-500/20"
              />
              <h1 className="text-5xl font-bold mb-4">
                I'm <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Nithya</span>
              </h1>
              <p className="text-xl text-blue-600 font-semibold mb-6">Full-Stack Developer</p>
              <p className={`text-lg max-w-2xl mx-auto mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
               Passionate web developer focused on building innovative and scalable applications. 
               I specialize in crafting clean, efficient, and maintainable code using modern web technologies.
              </p>
              <div className="flex justify-center space-x-4">
                <a 
                  href="/Nithya_Resume.pdf"
                  download="Nithya_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all transform hover:-translate-y-1 flex items-center space-x-2"
                >
                  <Download size={20} />
                  <span>Download Resume</span>
                </a>
                <a 
                  href="#contact"
                  className="px-8 py-3 rounded-full font-semibold border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1"
                >
                  Contact
                </a>
              </div>
              <div className="flex justify-center space-x-6 mt-8">
                <a href="https://github.com/nithyasundaram31" target="_blank" rel="noopener noreferrer" className=" text-2xl hover:text-blue-600 transition-colors transform hover:scale-110">
                  <Github />
                </a>
                <a href="https://www.linkedin.com/in/nithya-s-49899b2a1" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-blue-600 transition-colors transform hover:scale-110">
                  <Linkedin />
                </a>
                <a href="mailto:nithyasundaram31@gmail.com" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-blue-600 transition-colors transform hover:scale-110">
                  <Mail />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

       {/* About Section */}
<section
  id="about"
  className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}
>
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold mb-4">
        About <span className="text-blue-600">Me</span>
      </h2>
      <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
    </div>

    <div className="grid md:grid-cols-2 gap-12 items-center">
      {/* Profile Image */}
      <div>
        <img
          src="/about.jpeg"
          alt="Developer workspace"
          className="w-64 h-64 rounded-full shadow-2xl mx-auto md:mx-0"
        />
      </div>

      {/* About Content */}
      <div>
        <h3 className="text-2xl font-bold mb-6">
          MERN Stack Developer with Passion for Building Web Solutions
        </h3>
        <p
          className={`text-lg mb-6 ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}
        >
          I'm Nithya, a dedicated full-stack developer specializing in the MERN
          stack (MongoDB, Express.js, React, and Node.js). With a strong
          foundation in both frontend and backend technologies, I create
          seamless, responsive, and scalable web applications.
        </p>
        <p
          className={`text-lg mb-8 ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}
        >
          I started exploring web development out of curiosity about how websites
          are built, and it quickly became a passion for creating interactive and
          seamless digital experiences. I focus on building clean, efficient
          solutions that are both functional and enjoyable to use.
        </p>

        {/* Skills Section */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <div
              className={`p-4 rounded-lg ${
                darkMode ? 'bg-gray-700' : 'bg-gray-50'
              }`}
            >
              <h4 className="font-semibold text-blue-600">Frontend Focus</h4>
              <p
                className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}
              >
                JavaScript, React.js, Redux, HTML, CSS, Tailwind CSS
              </p>
            </div>
          </div>

          <div>
            <div
              className={`p-4 rounded-lg ${
                darkMode ? 'bg-gray-700' : 'bg-gray-50'
              }`}
            >
              <h4 className="font-semibold text-blue-600">Backend Focus</h4>
              <p
                className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}
              >
                Node.js, Express, MongoDB, RESTful APIs
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


      

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              My <span className="text-blue-600">Skills</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
            <p className={`text-lg ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
              Technologies I use to build modern and scalable web applications.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {skills.map((skill, index) => (
              <div
                key={index}
                className={`group p-8 rounded-2xl text-center transition-all duration-300 hover:scale-105 cursor-pointer ${
                  darkMode
                    ? "bg-gray-800 hover:bg-gray-700 shadow-lg"
                    : "bg-white hover:bg-gray-50 shadow-lg hover:shadow-xl"
                }`}
              >
                <div className="flex justify-center mb-4">{skill.icon}</div>
                <h3 className="font-bold text-lg">{skill.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">My <span className="text-blue-600">Projects</span></h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
            <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Here are some of my recent projects showcasing my skills and expertise.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`group rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 ${
                  darkMode 
                    ? 'bg-gray-700 shadow-lg hover:shadow-xl' 
                    : 'bg-gray-50 shadow-lg hover:shadow-xl'
                }`}
              >
                <div className={`h-48 flex items-center mb-4 justify-center text-6xl ${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>
                  {project.image}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className={`text-sm mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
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
                  <div className="flex space-x-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      <Github size={16} />
                      <span className="text-sm">Code</span>
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 transition-colors"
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

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Get In <span className="text-blue-600">Touch</span></h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
            <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Feel free to reach out for collaborations or just a friendly hello.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <MapPin className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold">Location</h3>
                    <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Chennai, India</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <Mail className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>nithyasundaram31@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors ${
                    darkMode 
                      ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  }`}
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors ${
                    darkMode 
                      ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  }`}
                />
              </div>
              <div>
                <textarea
                  rows={5}
                  placeholder="Your Message"
                  className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors resize-none ${
                    darkMode 
                      ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  }`}
                ></textarea>
              </div>
              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all transform hover:-translate-y-1">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 ${darkMode ? 'bg-gray-800' : 'bg-white'} border-t ${
        darkMode ? 'border-gray-700' : 'border-gray-200'
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
            © {new Date().getFullYear()} Nithya . All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
