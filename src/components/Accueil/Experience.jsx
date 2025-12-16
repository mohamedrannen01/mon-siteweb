import React from 'react';
import { FaBriefcase, FaCalendar, FaMapMarkerAlt, FaCode, FaDatabase, FaServer, FaMobile, FaPaintBrush } from 'react-icons/fa';

const Experience = () => {
  const user = {
    name: "Mohamed Rannen",
    title: "Développeur Full-Stack & Mobile",
    email: "rannenmed@gmail.com",
    phone: "+216 44 930 646",
    location: "Sfax, Tunisie",
    availability: "Disponible immédiatement",
    bio: "Développeur passionné avec une expertise en React, Flutter, Spring Boot et MySQL. Je transforme des idées complexes en solutions digitales simples et efficaces.",
    
    experiences: [
      {
        id: 1,
        period: "10 Juillet 2025 - 20 Août 2025",
        role: "Stage d'été - Développeur Full-Stack",
        company: "SUNEVIT",
        location: "Sfax, Tunisie",
        type: "Stage Professionnel",
        description: "Développement d'une application web complète pour la génération automatisée de traites bancaires avec interface intuitive et gestion sécurisée des données.",
        achievements: [
          "Conception et développement d'une application web full-stack",
          "Création d'une interface utilisateur moderne avec React.js",
          "Implémentation d'une API RESTful avec Node.js et Express",
          "Gestion de base de données MySQL avec migrations et optimisations",
          "Mise en place d'un système d'authentification sécurisé",
          "Tests unitaires et d'intégration pour garantir la qualité"
        ],
        technologies: ["React", "Node.js", "MySQL"]
      },
      {
        id: 2,
        period: "1 Mai 2025 - 3 Juin 2025",
        role: "Projet Académique - Développeur .NET",
        company: "Projet Universitaire",
        location: "IIT Sfax, Tunisie",
        type: "Projet Académique",
        description: "Développement d'une plateforme web de gestion académique permettant aux étudiants de suivre leur parcours, s'inscrire aux formations et consulter leurs résultats.",
        achievements: [
          "Architecture MVC complète avec .NET Framework",
          "Base de données SQL Server avec relations complexes",
          "Système d'authentification et autorisations par rôles",
          "Interface responsive et accessible"
        ],
        technologies: [".NET MVC", "C#", "SQL Server"]
      }
    ],

    skills: [
      { name: "React/Next.js", level: 90, icon: <FaCode />, color: "from-blue-500 to-cyan-500" },
      { name: "Node.js/Express", level: 85, icon: <FaServer />, color: "from-green-500 to-emerald-500" },
      { name: "Flutter", level: 80, icon: <FaMobile />, color: "from-sky-500 to-blue-500" },
      { name: "Spring Boot", level: 75, icon: <FaServer />, color: "from-green-600 to-emerald-600" },
      { name: "MySQL/SQL", level: 90, icon: <FaDatabase />, color: "from-orange-500 to-amber-500" },
      { name: "UI/UX Design", level: 70, icon: <FaPaintBrush />, color: "from-purple-500 to-pink-500" }
    ]
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-50 to-emerald-50/30 py-16 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Mon <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Parcours</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {user.experiences.length} expériences professionnelles dans le développement web et la création de solutions digitales innovantes.
          </p>
        </div>

        {/* User Info Card */}
        <div className="bg-gradient-to-br from-white to-emerald-50 rounded-3xl shadow-2xl p-8 mb-16 border border-emerald-100 hover-lift">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3">{user.name}</h3>
              <p className="text-xl text-emerald-600 font-semibold mb-6">{user.title}</p>
              <p className="text-gray-600 leading-relaxed text-lg">{user.bio}</p>
              
              {/* Availability badge */}
              <div className="inline-flex items-center gap-2 mt-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-3 rounded-full">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                <span className="font-semibold">{user.availability}</span>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                  <FaMapMarkerAlt className="text-white text-xl" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Localisation</p>
                  <p className="text-lg font-semibold text-gray-900">{user.location}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center">
                  <span className="text-white text-xl">📧</span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-lg font-semibold text-gray-900">{user.email}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center">
                  <span className="text-white text-xl">📱</span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Téléphone</p>
                  <p className="text-lg font-semibold text-gray-900">{user.phone}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Mes <span className="text-emerald-600">Compétences</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {user.skills.map((skill, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 hover-lift">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center`}>
                    <div className="text-white text-xl">
                      {skill.icon}
                    </div>
                  </div>
                  <span className="text-2xl font-bold text-gray-900">{skill.level}%</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{skill.name}</h3>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Experience */}
        <div className="relative">
          {/* Vertical Line - Desktop */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-emerald-400 to-teal-500"></div>

          {/* Experience Items */}
          <div className="space-y-16">
            {user.experiences.map((exp, index) => (
              <div 
                key={exp.id}
                className={`relative grid md:grid-cols-2 gap-8 items-start ${
                  index % 2 === 0 ? '' : 'md:flex-row-reverse'
                }`}
              >
                {/* Left Side (or Right on odd items) */}
                {index % 2 === 0 && (
                  <div className="hidden md:block">
                    <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 hover-lift border border-emerald-100 ml-auto max-w-sm">
                      <div className="flex items-center gap-3 text-emerald-600 font-semibold mb-3">
                        <FaCalendar className="text-xl" />
                        <span className="text-lg">{exp.period}</span>
                      </div>
                      <span className="inline-block bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                        {exp.type}
                      </span>
                    </div>
                  </div>
                )}

                {/* Center Dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full border-4 border-white shadow-2xl z-10 hover:scale-125 transition-transform"></div>
                </div>

                {/* Right Side (or Left on odd items) */}
                <div className={`${index % 2 === 0 ? 'md:col-start-2' : ''}`}>
                  <div className="bg-gradient-to-br from-white to-emerald-50 rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-500 hover:scale-105 border border-emerald-100 hover-lift">
                    
                    {/* Mobile Period */}
                    <div className="md:hidden flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3 text-emerald-600 font-semibold">
                        <FaCalendar />
                        <span>{exp.period}</span>
                      </div>
                      <span className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                        {exp.type}
                      </span>
                    </div>

                    {/* Role & Company */}
                    <div className="mb-6">
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{exp.role}</h3>
                      <div className="flex items-center gap-3 text-gray-600">
                        <div className="flex items-center gap-2">
                          <FaBriefcase className="text-emerald-500" />
                          <span className="font-semibold">{exp.company}</span>
                        </div>
                        <span className="text-gray-300">•</span>
                        <div className="flex items-center gap-2">
                          <FaMapMarkerAlt className="text-gray-400" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 mb-8 leading-relaxed text-lg">{exp.description}</p>

                    {/* Achievements */}
                    <div className="mb-8">
                      <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                        Réalisations clés
                      </h4>
                      <ul className="space-y-3">
                        {exp.achievements.map((achievement, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-gray-700">
                            <div className="flex-shrink-0 mt-1">
                              <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                                <span className="text-emerald-600 text-sm">✓</span>
                              </div>
                            </div>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                        Technologies utilisées
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, idx) => (
                          <span 
                            key={idx}
                            className="px-4 py-2 bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-700 rounded-full text-sm font-medium border border-emerald-200 hover:border-emerald-300 transition-colors hover:scale-105"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side Period (odd items) */}
                {index % 2 !== 0 && (
                  <div className="hidden md:block">
                    <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 hover-lift border border-emerald-100 max-w-sm">
                      <div className="flex items-center gap-3 text-emerald-600 font-semibold mb-3">
                        <FaCalendar className="text-xl" />
                        <span className="text-lg">{exp.period}</span>
                      </div>
                      <span className="inline-block bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                        {exp.type}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-12 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-6">Intéressé par mon profil ?</h2>
            <p className="text-emerald-100 text-xl mb-8 max-w-2xl mx-auto">
              N'hésitez pas à me contacter pour discuter de votre projet ou pour toute opportunité de collaboration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="inline-block">
                <button className="bg-white text-emerald-700 px-8 py-4 rounded-xl font-semibold hover:bg-emerald-50 hover:scale-105 transition-all duration-300 shadow-lg">
                  Me contacter
                </button>
              </a>
              <a href="/about" className="inline-block">
                <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 hover:scale-105 transition-all duration-300">
                  En savoir plus
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;