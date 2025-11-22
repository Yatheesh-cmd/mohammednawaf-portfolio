import React, { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, Phone, ChevronDown, Code, Database, Globe, Briefcase, GraduationCap, Award, User, Menu, X, ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const skills = [
    { name: 'React', level: 90, icon: <Code className="w-6 h-6" />, color: 'from-cyan-400 to-blue-500' },
    { name: 'Node.js', level: 85, icon: <Database className="w-6 h-6" />, color: 'from-green-400 to-emerald-500' },
    { name: 'Express', level: 85, icon: <Database className="w-6 h-6" />, color: 'from-gray-400 to-gray-600' },
    { name: 'MongoDB', level: 80, icon: <Database className="w-6 h-6" />, color: 'from-green-500 to-lime-500' },
    { name: 'JavaScript', level: 90, icon: <Code className="w-6 h-6" />, color: 'from-yellow-400 to-orange-500' },
    { name: 'HTML/CSS', level: 95, icon: <Globe className="w-6 h-6" />, color: 'from-orange-400 to-red-500' },
    { name: 'Bootstrap', level: 85, icon: <Globe className="w-6 h-6" />, color: 'from-purple-500 to-pink-500' },
    { name: 'Tailwind CSS', level: 90, icon: <Globe className="w-6 h-6" />, color: 'from-cyan-400 to-blue-500' }
  ];

  const projects = [
    {
      title: 'Medical Appointment System',
      description: 'A comprehensive web-based application built using React (frontend) and Express.js (backend). Features include user registration, login, doctor profiles, and online appointment booking with real-time availability.',
      tech: ['React', 'Express.js', 'MongoDB', 'Node.js', 'JWT', 'REST API'],
      gradient: 'from-blue-500 to-cyan-500',
      imageUrl: 'https://mobisoftinfotech.com/resources/wp-content/uploads/2018/07/Banner-1.png',
      link: '#'
    },
    {
      title: 'Weather Prediction System',
      description: 'Advanced weather prediction system built using Python and machine learning algorithms. Utilizes historical weather data with 85%+ accuracy in predicting rainy/sunny conditions.',
      tech: ['Python', 'Machine Learning', 'Pandas', 'Scikit-learn', 'Data Analysis'],
      gradient: 'from-purple-500 to-pink-500',
      imageUrl: 'https://blog.worldweatheronline.com/wp-content/uploads/2024/11/Weather-Forecasting.png',
      link: '#'
    }
  ];

  const experiences = [
    {
      title: 'MERN STACK DEVELOPMENT INTERN',
      company: 'ZIAYA ACADEMY (KOCHI)',
      period: 'May 2025 - September 2025',
      type: 'internship',
      responsibilities: [
        'Developed full-stack web applications using MongoDB, Express.js, React, and Node.js',
        'Collaborated with development team on agile projects and code reviews',
        'Implemented responsive designs ensuring cross-browser compatibility',
        'Built RESTful APIs and managed database operations'
      ]
    },
    {
      title: 'MERN STACK DEVELOPMENT COURSE',
      company: 'LUMINAR TECHNOLAB (CALICUT)',
      period: 'October 2024 - June 2025',
      type: 'course',
      responsibilities: [
        'Completed intensive MERN stack development training program',
        'Mastered front-end and back-end development technologies',
        'Built multiple projects including e-commerce and social media applications',
        'Learned best practices in code organization and deployment'
      ]
    }
  ];

  const languages = [
    { name: 'English', flag: '🇬🇧', level: 'Professional' },
    { name: 'Malayalam', flag: '🇮🇳', level: 'Native' },
    { name: 'Hindi', flag: '🇮🇳', level: 'Intermediate' },
    { name: 'Arabic', flag: '🇸🇦', level: 'Basic' }
  ];

  const FloatingParticles = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className="absolute bg-cyan-400/20 rounded-full animate-float"
          style={{
            width: Math.random() * 6 + 2 + 'px',
            height: Math.random() * 6 + 2 + 'px',
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            animationDelay: Math.random() * 5 + 's',
            animationDuration: Math.random() * 10 + 10 + 's'
          }}
        />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-x-hidden">
      {/* Animated Background Gradient */}
      <div
        className="fixed inset-0 opacity-30 transition-all duration-1000 animate-gradient-bg"
        style={{
          background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(56, 189, 248, 0.15), transparent 80%)`
        }}
      />

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-slate-900/95 backdrop-blur-xl shadow-2xl shadow-cyan-500/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent animate-pulse">
              MN
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-all duration-500 relative group ${activeSection === section ? 'text-cyan-400 font-semibold' : 'text-gray-300 hover:text-cyan-400'}`}
                >
                  {section}
                  <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 group-hover:w-full ${activeSection === section ? 'w-full' : ''}`} />
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-slate-800/50 transition-all duration-300 backdrop-blur-lg border border-cyan-500/20"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/98 backdrop-blur-xl border-b border-cyan-500/20 animate-slideDown">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`block w-full text-left px-3 py-3 rounded-lg capitalize transition-all duration-300 transform hover:translate-x-2 ${activeSection === section ? 'bg-cyan-500/20 text-cyan-400 border-l-4 border-cyan-400' : 'text-gray-300 hover:bg-slate-800/50'}`}
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <FloatingParticles />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/20 to-transparent animate-pulse"></div>
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-cyan-400/10 rounded-full animate-pulse"
              style={{
                width: Math.random() * 4 + 1 + 'px',
                height: Math.random() * 4 + 1 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                animationDelay: Math.random() * 3 + 's',
                animationDuration: Math.random() * 3 + 2 + 's'
              }}
            />
          ))}
        </div>

        <div className="text-center z-10 px-4">
          <div className="mb-8 relative animate-gentle-float">
            <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 p-1 animate-pulse border-4 border-cyan-500/30">
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
                <img
                  src="https://media.licdn.com/dms/image/v2/D5603AQGHGAWutuYxrA/profile-displayphoto-scale_200_200/B56ZlfMNMlJsAY-/0/1758238661631?e=2147483647&v=beta&t=Gfkxdk4Bm6-pvfZuMZy7HwJvmQI7hnFwBgjHmicAn0M"
                  alt="Mohammed Nawaf KM"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent animate-pulse">
            MOHAMMED NAWAF KM
          </h1>
          <p className="text-xl md:text-3xl text-cyan-400 mb-8 font-light tracking-wide">
            MERN STACK WEB DEVELOPER
          </p>
          <div className="flex justify-center space-x-6 mb-12">
            <a href="https://github.com/mhdnawaf" target="_blank" rel="noopener noreferrer"
               className="p-3 bg-slate-800/50 rounded-full hover:bg-cyan-500/20 hover:scale-110 transition-all duration-300 border border-cyan-500/30 group">
              <Github className="w-6 h-6 group-hover:scale-125 transition-transform duration-300" />
            </a>
            <a href="https://www.linkedin.com/in/mohammed-nawaf-km/" target="_blank" rel="noopener noreferrer"
               className="p-3 bg-slate-800/50 rounded-full hover:bg-cyan-500/20 hover:scale-110 transition-all duration-300 border border-cyan-500/30 group">
              <Linkedin className="w-6 h-6 group-hover:scale-125 transition-transform duration-300" />
            </a>
            <a href="mailto:nawafkoyappathodi@gmail.com"
               className="p-3 bg-slate-800/50 rounded-full hover:bg-cyan-500/20 hover:scale-110 transition-all duration-300 border border-cyan-500/30 group">
              <Mail className="w-6 h-6 group-hover:scale-125 transition-transform duration-300" />
            </a>
            <a href="tel:8138807155"
               className="p-3 bg-slate-800/50 rounded-full hover:bg-cyan-500/20 hover:scale-110 transition-all duration-300 border border-cyan-500/30 group">
              <Phone className="w-6 h-6 group-hover:scale-125 transition-transform duration-300" />
            </a>
          </div>
          <button onClick={() => scrollToSection('about')} className="animate-bounce text-cyan-400 group">
            <ChevronDown className="w-8 h-8 mx-auto group-hover:rotate-180 transition-transform duration-500" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 flex items-center justify-center animate-fade-in">
            <div className="p-3 bg-cyan-500/20 rounded-2xl mr-4 border border-cyan-500/30 animate-bounce">
              <User className="w-8 h-8 text-cyan-400" />
            </div>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">About Me</span>
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="bg-slate-800/50 backdrop-blur-lg rounded-3xl p-8 border border-cyan-500/30 hover:border-cyan-400 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10 group animate-slide-up">
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Highly skilled and results-driven <span className="text-cyan-400 font-semibold">MERN Stack Developer</span> specializing in designing and developing dynamic web applications.
                Adept at both front-end and back-end development, with a strong understanding of responsive design principles and cross-browser compatibility.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                Proven ability to deliver high-quality code within tight deadlines and collaborate effectively with cross-functional teams to create seamless user experiences.
                Passionate about learning new technologies and implementing best practices in software development.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {languages.map((lang, idx) => (
                  <div key={idx} className="bg-slate-700/50 rounded-xl p-4 text-center hover:bg-cyan-500/20 transition-all duration-500 transform hover:-translate-y-1 border border-cyan-500/20 group">
                    <div className="text-3xl mb-2 animate-pulse">{lang.flag}</div>
                    <div className="text-sm font-semibold text-gray-300">{lang.name}</div>
                    <div className="text-xs text-cyan-400 mt-1">{lang.level}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[{ number: '1+', text: 'Years Experience' }, { number: '2+', text: 'Projects Completed' }, { number: '5+', text: 'Technologies' }, { number: '100%', text: 'Client Satisfaction' }].map((stat, idx) => (
                <div key={idx} className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 text-center border border-cyan-500/30 hover:border-cyan-400 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/10 group animate-slide-up delay-200" style={{ animationDelay: `${idx * 100}ms` }}>
                  <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2 group-hover:scale-110 transition-transform duration-300">{stat.number}</div>
                  <div className="text-sm text-gray-300">{stat.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 flex items-center justify-center animate-fade-in">
            <div className="p-3 bg-cyan-500/20 rounded-2xl mr-4 border border-cyan-500/30 animate-bounce">
              <Award className="w-8 h-8 text-cyan-400" />
            </div>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Technical Skills</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, idx) => (
              <div key={idx} className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-cyan-500/30 hover:border-cyan-400 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/10 group animate-slide-up delay-300" style={{ animationDelay: `${idx * 100}ms` }}>
                <div className="flex items-center mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${skill.color} mr-4 group-hover:scale-110 transition-transform duration-300 animate-pulse`}>
                    {skill.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-lg text-gray-200">{skill.name}</span>
                      <span className="text-cyan-400 font-bold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                      <div className={`h-full rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out group-hover:animate-progress`} style={{ width: `${skill.level}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 flex items-center justify-center animate-fade-in">
            <div className="p-3 bg-cyan-500/20 rounded-2xl mr-4 border border-cyan-500/30 animate-bounce">
              <Briefcase className="w-8 h-8 text-cyan-400" />
            </div>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Experience</span>
          </h2>

          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 to-blue-500 transform -translate-x-1/2 md:block animate-pulse"></div>

            {experiences.map((exp, idx) => (
              <div key={idx} className={`relative mb-12 ${idx % 2 === 0 ? 'md:pr-8 md:ml-auto md:w-1/2' : 'md:pl-8 md:mr-auto md:w-1/2'} transform transition-all duration-500 hover:scale-105 animate-slide-up delay-400`} style={{ animationDelay: `${idx * 200}ms` }}>
                <div className={`absolute top-6 ${idx % 2 === 0 ? 'left-6 md:left-1/2 md:-ml-3' : 'left-6 md:left-1/2 md:-ml-3'} w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center z-10 border-4 border-slate-900 animate-pulse`}>
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/30 hover:border-cyan-400 transition-all duration-500 ml-12 md:ml-0 hover:shadow-2xl hover:shadow-cyan-500/10 group">
                  <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold mb-4 ${exp.type === 'internship' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'bg-purple-500/20 text-purple-400 border border-purple-500/30'} group-hover:scale-105 transition-transform duration-300`}>
                    {exp.type.toUpperCase()}
                  </div>

                  <h3 className="text-2xl font-bold text-cyan-400 mb-2 group-hover:translate-x-2 transition-transform duration-300">{exp.title}</h3>
                  <p className="text-lg text-gray-300 mb-2 font-semibold">{exp.company}</p>
                  <p className="text-cyan-300 mb-6 font-medium">{exp.period}</p>

                  <ul className="space-y-3">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start text-gray-300 group-hover:text-cyan-300 transition-colors duration-300">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0 animate-pulse"></div>
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects, Education, Contact, Footer – unchanged except icon fix in Contact */}
      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 flex items-center justify-center animate-fade-in">
            <div className="p-3 bg-cyan-500/20 rounded-2xl mr-4 border border-cyan-500/30 animate-bounce">
              <Code className="w-8 h-8 text-cyan-400" />
            </div>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Featured Projects</span>
          </h2>

          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="group relative bg-slate-800/50 backdrop-blur-lg rounded-3xl p-8 border border-cyan-500/30 hover:border-cyan-400 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/10 overflow-hidden animate-slide-up delay-500" style={{ animationDelay: `${idx * 200}ms` }}>
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 animate-pulse`}></div>

                <div className="relative z-10">
                  <div className="relative overflow-hidden rounded-2xl mb-6 h-48 bg-slate-700 group">
                    <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                      <span className="text-white font-bold text-lg">View Project</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-2xl font-bold text-cyan-400 group-hover:translate-x-2 transition-transform duration-300">{project.title}</h3>
                    <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-colors duration-300 group-hover:rotate-45" />
                  </div>

                  <p className="text-gray-300 mb-6 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">{project.description}</p>

                  <div className="flex flex-wrap gap-3">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-4 py-2 bg-slate-700/70 rounded-full text-sm text-cyan-400 border border-cyan-500/50 group-hover:border-cyan-400 group-hover:bg-cyan-500/20 transition-all duration-300 group-hover:scale-105">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 flex items-center justify-center animate-fade-in">
            <div className="p-3 bg-cyan-500/20 rounded-2xl mr-4 border border-cyan-500/30 animate-bounce">
              <GraduationCap className="w-8 h-8 text-cyan-400" />
            </div>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Education</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/30 hover:border-cyan-400 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/10 group animate-slide-up delay-600">
              <div className="text-cyan-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                <GraduationCap className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold text-cyan-400 mb-2 group-hover:translate-x-2 transition-transform duration-300">BSC COMPUTER SCIENCE</h3>
              <p className="text-lg text-gray-300 mb-2 font-semibold">UNIVERSITY OF CALICUT</p>
              <p className="text-cyan-300 mb-4 font-medium">2021 - 2024</p>
              <p className="text-gray-400">Calicut, Kerala</p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/30 hover:border-cyan-400 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/10 group animate-slide-up delay-700">
              <div className="text-cyan-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                <GraduationCap className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold text-cyan-400 mb-2 group-hover:translate-x-2 transition-transform duration-300">HIGHER EDUCATION</h3>
              <p className="text-lg text-gray-300 mb-2 font-semibold">COMPUTER SCIENCE</p>
              <p className="text-lg text-gray-300 mb-2">Technical Higher Secondary School Vazhakkad</p>
              <p className="text-cyan-300 mb-4 font-medium">2019 - 2021</p>
              <p className="text-gray-400">Malappuram, Kerala</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-4xl mx-auto w-full text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 animate-fade-in">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Let's Work Together</span>
          </h2>

          <div className="bg-slate-800/50 backdrop-blur-lg rounded-3xl p-12 border border-cyan-500/30 hover:border-cyan-400 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10 group animate-slide-up delay-800">
            <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto group-hover:text-gray-200 transition-colors duration-300">
              I'm currently looking for new opportunities and exciting projects. Whether you have a question or just want to say hi, I'll get back to you as soon as possible!
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="text-center group/item">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-cyan-500/20 rounded-2xl mb-4 border border-cyan-500/30 group-hover/item:bg-cyan-500/30 transition-all duration-300">
                  <Mail className="w-8 h-8 text-cyan-400 group-hover/item:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-lg font-semibold text-gray-200 mb-2">Email</h3>
                <a href="mailto:nawafkoyappathodi@gmail.com" className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300">
                  nawafkoyappathodi@gmail.com
                </a>
              </div>

              <div className="text-center group/item">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-cyan-500/20 rounded-2xl mb-4 border border-cyan-500/30 group-hover/item:bg-cyan-500/30 transition-all duration-300">
                  <Phone className="w-8 h-8 text-cyan-400 group-hover/item:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-lg font-semibold text-gray-200 mb-2">Phone</h3>
                <a href="tel:8138807155" className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300">
                  +91 8138807155
                </a>
              </div>
            </div>

            <div className="flex justify-center space-x-6">
              {[
                { icon: Github, href: "https://github.com/mhdnawaf", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/mohammed-nawaf-km/", label: "LinkedIn" }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 bg-slate-700/50 rounded-2xl hover:bg-cyan-500/20 hover:scale-110 transition-all duration-500 border border-cyan-500/30 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20"
                >
                  <social.icon className="w-6 h-6 group-hover:scale-125 transition-transform duration-300" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900/80 backdrop-blur-lg py-8 px-4 border-t border-cyan-500/30">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">© 2025 Mohammed Nawaf KM. Built with React & Tailwind CSS</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes float { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-20px) rotate(180deg); } }
        @keyframes gradient { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        @keyframes slideDown { from { transform: translateY(-20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes gentle-float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        @keyframes fade-in { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slide-up { from { opacity: 0; transform: translateY(50px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes progress { 0% { width: 0%; } 100% { width: inherit; } }

        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-gradient-bg { background-size: 400% 400%; animation: gradient 15s ease infinite; }
        .animate-gentle-float { animation: gentle-float 6s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in 1s ease-out forwards; }
        .animate-slide-up { animation: slide-up 0.8s ease-out forwards; }
        .animate-progress { animation: progress 1.5s ease-out forwards; }
        .animate-slideDown { animation: slideDown 0.3s ease-out; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }
        .delay-600 { animation-delay: 0.6s; }
        .delay-700 { animation-delay: 0.7s; }
        .delay-800 { animation-delay: 0.8s; }
      `}</style>
    </div>
  );
}