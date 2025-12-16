import React from 'react'
import { FaRocket, FaPlay, FaGithub, FaLinkedin, FaCode, FaMobile } from 'react-icons/fa';

const Hero = () => {
  const user = {
    name: "Mohamed Rannen",
    title: "Étudiant en licence informatique génie Logiciel (3ème année)",
    description: "Développeur passionné par les applications web modernes et les solutions mobiles innovantes.",
    avatar: "../images/av.webp",
    stats: {
      projects: 10,
      experience: "2 ans"
    },
    socials: {
      github: "https://github.com/mohamedrannen01",
      linkedin: "https://linkedin.com/in/mohamed-rannen-24bba5267/"
    },
    email: "rannenmed@gmail.com",
    location: "Sfax, Tunisie"
  };

  return (
    <section className="relative bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 text-white min-h-screen flex items-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="absolute top-0 left-0 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-block bg-white/20 backdrop-blur-md px-5 py-2 rounded-full text-sm font-medium border border-white/30 mb-2">
              🌿 {user.location} • Prêt pour nouveaux défis
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Bonjour, je suis
              <span className="block bg-gradient-to-r from-emerald-300 to-teal-200 bg-clip-text text-transparent animate-gradient">
                {user.name}
              </span>
            </h1>
            
            <h2 className="text-2xl md:text-3xl font-semibold text-emerald-100">
              {user.title}
            </h2>
            
            <p className="text-xl text-emerald-100 max-w-xl leading-relaxed">
              {user.description}
            </p>
            
            {/* Tech Stack */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg">
                <FaCode className="text-emerald-300" />
                <span className="text-sm">Web Developer</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg">
                <FaMobile className="text-teal-300" />
                <span className="text-sm">Mobile Developer</span>
              </div>
            </div>
            
            {/* Buttons */}
            <div className="flex flex-wrap gap-4 pt-6">
              <a href="/experience">
                <button className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-8 py-4 rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-105 hover-lift">
                  <FaRocket />
                  Voir mes projets
                </button>
              </a>
              <a href="/contact">
                <button className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 flex items-center gap-2 hover:scale-105">
                  <FaPlay />
                  Me contacter
                </button>
              </a>
            </div>
            
            {/* Socials */}
            <div className="flex gap-4 pt-6">
              <a 
                href={user.socials.github} 
                className="bg-white/20 p-3 rounded-xl hover:bg-white/30 transition-all hover:scale-110"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub className="text-2xl" />
              </a>
              <a 
                href={user.socials.linkedin} 
                className="bg-white/20 p-3 rounded-xl hover:bg-white/30 transition-all hover:scale-110"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin className="text-2xl" />
              </a>
            </div>
            
            {/* Stats */}
            <div className="flex gap-8 pt-8 border-t border-white/20">
              <div>
                <p className="text-3xl font-bold text-emerald-300">{user.stats.projects}+</p>
                <p className="text-emerald-200 text-sm">Projets réalisés</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-teal-300">{user.stats.experience}</p>
                <p className="text-emerald-200 text-sm">Expérience</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-cyan-300">100%</p>
                <p className="text-emerald-200 text-sm">Satisfaction</p>
              </div>
            </div>
          </div>
          
          {/* Image/Avatar */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400/40 to-teal-400/40 rounded-3xl blur-3xl"></div>
            <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl blur-xl opacity-30 animate-pulse"></div>
            <img 
              src={user.avatar} 
              alt={user.name}
              className="relative rounded-3xl shadow-2xl border-4 border-white/20 hover:scale-105 transition-transform duration-500 w-full max-w-lg mx-auto glow-effect"
            />
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-cyan-400 to-teal-400 rounded-2xl rotate-12 shadow-2xl flex items-center justify-center">
              <FaCode className="text-white text-2xl" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-300 rounded-2xl -rotate-12 shadow-2xl flex items-center justify-center">
              <FaMobile className="text-white text-xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;