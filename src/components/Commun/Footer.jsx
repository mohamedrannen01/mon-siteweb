import React from 'react';
import { FaGithub, FaLinkedin, FaHeart, FaCode } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gradient-to-r from-emerald-900 via-teal-800 to-cyan-800 text-white mt-16 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
          
          {/* Logo and Brand */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-300 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">MR</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Mohamed Rannen</h3>
                <p className="text-emerald-200 text-sm">Développeur Full-Stack</p>
              </div>
            </div>
            
            <p className="text-emerald-100 text-center lg:text-left max-w-md">
              Passionné par la création de solutions digitales innovantes et performantes
            </p>
          </div>
          
          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-8">
            <div>
              <h4 className="font-bold text-lg mb-3 text-emerald-300">Navigation</h4>
              <ul className="space-y-2">
                <li><a href="/" className="text-emerald-100 hover:text-white transition hover:underline">Accueil</a></li>
                <li><a href="/about" className="text-emerald-100 hover:text-white transition hover:underline">À propos</a></li>
                <li><a href="/experience" className="text-emerald-100 hover:text-white transition hover:underline">Expérience</a></li>
                <li><a href="/contact" className="text-emerald-100 hover:text-white transition hover:underline">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-3 text-emerald-300">Services</h4>
              <ul className="space-y-2">
                <li><span className="text-emerald-100">Développement Web</span></li>
                <li><span className="text-emerald-100">Applications Mobiles</span></li>
                <li><span className="text-emerald-100">Solutions Backend</span></li>
                <li><span className="text-emerald-100">Consultation Tech</span></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-3 text-emerald-300">Contact</h4>
              <ul className="space-y-2">
                <li className="text-emerald-100">rannenmed@gmail.com</li>
                <li className="text-emerald-100">+216 44 930 646</li>
                <li className="text-emerald-100">Sfax, Tunisie</li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* Divider */}
        <div className="border-t border-emerald-700/50 my-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-emerald-200">
                © {currentYear} Mohamed Rannen. Tous droits réservés.
              </p>
              <p className="text-emerald-300/70 text-sm mt-1">
                Développé avec <FaHeart className="inline text-rose-500" /> et <FaCode className="inline text-emerald-400" />
              </p>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-4">
              <a 
                href="https://github.com/mohamedrannen01" 
                className="w-10 h-10 bg-emerald-800/50 rounded-lg flex items-center justify-center text-emerald-200 hover:bg-emerald-700 hover:text-white transition hover:scale-110"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub />
              </a>
              <a 
                href="https://linkedin.com/in/mohamed-rannen-24bba5267/" 
                className="w-10 h-10 bg-emerald-800/50 rounded-lg flex items-center justify-center text-emerald-200 hover:bg-emerald-700 hover:text-white transition hover:scale-110"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin />
              </a>
            </div>
            
            {/* Back to Top */}
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-6 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full font-medium hover:from-emerald-700 hover:to-teal-700 transition hover:scale-105"
            >
              ↑ Retour en haut
            </button>
          </div>
        </div>
        
        {/* Final Quote */}
        <div className="text-center pt-4">
          <p className="text-emerald-300/70 italic">
            "Le code est de la poésie logique qui donne vie aux idées."
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;