import React from 'react';
import { FaCode, FaRocket, FaUsers, FaLightbulb, FaCheckCircle, FaAward, FaGraduationCap, FaHeart, FaGlobe, FaShieldAlt } from 'react-icons/fa';

const About = () => {
  const user = {
    name: "Mohamed Rannen",
    title: "Développeur Full-Stack",
    tagline: "Créateur de solutions digitales innovantes",
    mainDescription: "Passionné par le développement web et les nouvelles technologies. Je transforme les idées complexes en solutions digitales simples, performantes et adaptées aux besoins de chaque client.",
    mission: "Ma mission est d'aider les entreprises à réussir leur transformation digitale en créant des outils web modernes, intuitifs et rentables.",
    
    image: "../images/av.webp",
    stats: {
      projects: 10,
      clients: 8,
      experience: "2 ans",
      satisfaction: "100%"
    },

    features: [
      {
        icon: <FaCode className="text-2xl" />,
        title: "Code de qualité",
        description: "J'écris du code propre, maintenable et optimisé selon les meilleures pratiques de l'industrie. Chaque ligne est pensée pour la performance et la scalabilité."
      },
      {
        icon: <FaRocket className="text-2xl" />,
        title: "Livraison rapide",
        description: "Méthodologie agile et sprints efficaces pour des livraisons dans les délais. Je m'adapte aux urgences tout en maintenant une qualité irréprochable."
      },
      {
        icon: <FaUsers className="text-2xl" />,
        title: "Accompagnement complet",
        description: "De la conception à la maintenance, je reste à vos côtés. Formation incluse pour que vous puissiez gérer votre solution en toute autonomie."
      },
      {
        icon: <FaLightbulb className="text-2xl" />,
        title: "Solutions innovantes",
        description: "Je veille constamment aux dernières tendances tech pour proposer des solutions modernes et compétitives qui vous démarquent."
      }
    ],

    expertise: [
      "Développement d'applications web modernes avec React et Node.js",
      "Développement d'applications mobiles avec Flutter",
      "Architecture backend Spring Boot & développement d'APIs scalables",
      "Solutions web personnalisées avec PHP et gestion de bases de données SQL",
      "Optimisation de performances et requêtes SQL avancées",
      "Migration vers des architectures modernes et microservices",
      "Optimisation SEO et performance web",
      "Formation et accompagnement client"
    ],

    values: [
      {
        icon: <FaHeart />,
        title: "Passion",
        description: "Je mets toute mon énergie et mon enthousiasme dans chaque projet"
      },
      {
        icon: <FaGlobe />,
        title: "Innovation",
        description: "Toujours à la recherche des dernières technologies et meilleures pratiques"
      },
      {
        icon: <FaShieldAlt />,
        title: "Fiabilité",
        description: "Des solutions robustes et un support réactif pour votre tranquillité d'esprit"
      }
    ],

    education: [
      {
        icon: <FaGraduationCap />,
        degree: "Étudiant en licence informatique génie Logiciel (3ème année)",
        school: "Institut International des Technologies de Sfax (IIT)",
        year: "2023-présent",
        color: "from-emerald-500 to-teal-500"
      },
      {
        icon: <FaAward />,
        degree: "Baccalauréat en Sciences Informatiques",
        school: "Lycée Mostafa Fourati",
        year: "2022-2023",
        color: "from-teal-500 to-cyan-500"
      }
    ]
  };

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white">
      
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl"></div>
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-base font-semibold text-emerald-600 mb-4">Votre Partenaire Digital</h2>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 mb-6">
              À propos de <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">moi</span>
            </h1>
            <p className="mt-6 text-xl leading-8 text-gray-700 max-w-2xl mx-auto">
              {user.mainDescription}
            </p>
          </div>

          {/* Stats */}
          <div className="mx-auto mt-20 max-w-5xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition-all duration-300 border border-emerald-100 hover-lift">
                <div className="text-4xl font-bold text-emerald-600 mb-3">{user.stats.projects}+</div>
                <div className="text-sm text-gray-600 font-medium">Projets réalisés</div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition-all duration-300 border border-teal-100 hover-lift">
                <div className="text-4xl font-bold text-teal-600 mb-3">{user.stats.clients}+</div>
                <div className="text-sm text-gray-600 font-medium">Clients satisfaits</div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition-all duration-300 border border-cyan-100 hover-lift">
                <div className="text-4xl font-bold text-cyan-600 mb-3">{user.stats.experience}</div>
                <div className="text-sm text-gray-600 font-medium">Expérience</div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition-all duration-300 border border-emerald-100 hover-lift">
                <div className="text-4xl font-bold text-emerald-600 mb-3">{user.stats.satisfaction}</div>
                <div className="text-sm text-gray-600 font-medium">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Features Section */}
      <div className="overflow-hidden py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-12 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
            
            {/* Left Content */}
            <div className="lg:pr-8 lg:pt-8">
              <div className="lg:max-w-lg">
                <h2 className="text-base font-semibold leading-7 text-emerald-600">Pourquoi me choisir ?</h2>
                <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                  Un partenaire digital de confiance
                </p>
                <p className="mt-6 text-lg leading-8 text-gray-700">
                  {user.mission}
                </p>

                <dl className="mt-12 max-w-xl space-y-8 text-base leading-7 text-gray-600 lg:max-w-none">
                  {user.features.map((feature, index) => (
                    <div key={index} className="relative pl-20 bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 group hover-lift">
                      <dt className="inline font-semibold text-gray-900 text-lg">
                        <div className={`absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg group-hover:scale-110 transition-transform duration-300 ${index % 2 === 0 ? 'group-hover:rotate-12' : 'group-hover:-rotate-12'}`}>
                          {feature.icon}
                        </div>
                        {feature.title}
                      </dt>
                      <dd className="inline mt-2 block"> {feature.description}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right Image */}
            <div className="flex items-center justify-center relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400/20 to-teal-400/20 rounded-3xl blur-3xl"></div>
              <img 
                src={user.image} 
                alt="Workspace"
                className="w-full max-w-none rounded-3xl shadow-2xl ring-1 ring-gray-400/10 hover:scale-105 transition-transform duration-500 relative z-10"
              />
              
              {/* Floating badges */}
              <div className="absolute -top-6 -right-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white p-4 rounded-2xl shadow-2xl rotate-6">
                <FaCode className="text-2xl" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-teal-500 to-cyan-500 text-white p-4 rounded-2xl shadow-2xl -rotate-6">
                <FaRocket className="text-2xl" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expertise Section */}
      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl"></div>
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-3xl lg:text-center mb-16">
            <h2 className="text-base font-semibold leading-7 text-emerald-600">Mon Expertise</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Compétences & Spécialisations
            </p>
            <p className="mt-4 text-lg text-gray-600">
              Une palette de compétences techniques pour répondre à tous vos besoins digitaux
            </p>
          </div>

          <div className="mx-auto max-w-4xl">
            <div className="grid gap-4">
              {user.expertise.map((skill, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4 bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover-lift group border border-emerald-100"
                >
                  <div className={`flex-shrink-0 mt-1 p-3 rounded-lg bg-gradient-to-br ${index % 3 === 0 ? 'from-emerald-500 to-teal-500' : index % 3 === 1 ? 'from-teal-500 to-cyan-500' : 'from-cyan-500 to-emerald-500'} group-hover:scale-110 transition-transform`}>
                    <FaCheckCircle className="text-white text-xl" />
                  </div>
                  <p className="text-gray-700 text-lg font-medium group-hover:text-emerald-700 transition-colors">{skill}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl lg:text-center mb-16">
            <h2 className="text-base font-semibold leading-7 text-emerald-600">Mes Valeurs</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Ce qui guide mon travail
            </p>
          </div>

          <div className="mx-auto max-w-5xl">
            <div className="grid md:grid-cols-3 gap-8">
              {user.values.map((value, index) => (
                <div 
                  key={index}
                  className="relative bg-gradient-to-br from-white to-emerald-50 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover-lift group border border-emerald-100"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-emerald-400/20 to-teal-400/20 rounded-bl-full"></div>
                  <div className={`text-4xl mb-6 p-4 rounded-xl bg-gradient-to-br ${index === 0 ? 'from-rose-500 to-pink-500' : index === 1 ? 'from-emerald-500 to-teal-500' : 'from-blue-500 to-cyan-500'} text-white w-16 h-16 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    {value.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-emerald-700 transition">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Education Section */}
      <div className="bg-gradient-to-br from-emerald-700 via-teal-700 to-cyan-800 py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white/10 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl"></div>
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-3xl lg:text-center mb-16">
            <h2 className="text-base font-semibold leading-7 text-emerald-200">Formation</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Parcours Académique
            </p>
          </div>

          <div className="mx-auto max-w-3xl">
            <div className="space-y-6">
              {user.education.map((edu, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-6 bg-white/10 backdrop-blur-sm p-8 rounded-2xl hover:bg-white/20 transition-all duration-300 hover-lift group"
                >
                  <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-br ${edu.color} rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 transition-transform`}>
                    {edu.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-200 transition">{edu.degree}</h3>
                    <p className="text-emerald-100 mb-2 font-medium">{edu.school}</p>
                    <div className="inline-block bg-white/20 px-4 py-1 rounded-full">
                      <p className="text-emerald-200 text-sm">{edu.year}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl"></div>
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-6">
              Prêt à démarrer votre projet ?
            </h2>
            <p className="mt-6 text-xl leading-8 text-emerald-100 max-w-2xl mx-auto">
              Discutons ensemble de vos besoins et trouvons la solution digitale qui vous convient.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="/contact">
                <button className="rounded-xl bg-white text-emerald-700 px-10 py-5 text-lg font-semibold shadow-2xl hover:bg-emerald-50 hover:scale-105 transition-all duration-300 hover-lift">
                  Me contacter
                </button>
              </a>
              <a href="/experience">
                <button className="rounded-xl border-2 border-white text-white px-10 py-5 text-lg font-semibold hover:bg-white/10 transition-all duration-300 hover:scale-105">
                  Voir mes projets
                </button>
              </a>
            </div>
            
            {/* Contact info */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm">
                <p className="text-emerald-200 font-medium">Email</p>
                <p className="text-white text-lg">rannenmed@gmail.com</p>
              </div>
              <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm">
                <p className="text-emerald-200 font-medium">Téléphone</p>
                <p className="text-white text-lg">+216 44 930 646</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;