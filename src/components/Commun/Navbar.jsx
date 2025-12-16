// components/Commun/Navbar.jsx - VERSION GLASSMORPHISM
import React, { useState, useEffect } from 'react';
import { 
  FaBars, 
  FaTimes, 
  FaUser, 
  FaHome,
  FaUserCircle,
  FaBriefcase,
  FaPhone,
  FaSignOutAlt,
  FaTachometerAlt,
  FaCaretDown
} from 'react-icons/fa';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsAuthenticated(Boolean(token));
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'accueil', label: 'Accueil', path: '/', color: 'from-emerald-400 to-teal-400' },
    { id: 'about', label: 'À propos', path: '/about', color: 'from-teal-400 to-cyan-400' },
    { id: 'experience', label: 'Expérience', path: '/experience', color: 'from-cyan-400 to-blue-400' },
    { id: 'contact', label: 'Contact', path: '/contact', color: 'from-blue-400 to-indigo-400' },
  ];

  const handleLogout = () => {
    localStorage.clear();
    setIsAuthenticated(false);
    navigate('/');
    window.location.reload();
  };

  const currentPath = location.pathname;
  const activeColor = navItems.find(item => item.path === currentPath)?.color || 'from-emerald-400 to-teal-400';

  return (
    <>
      {/* Navbar avec effet Glassmorphism */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-xl shadow-lg py-3 border-b border-white/20'
          : 'bg-gradient-to-b from-black/5 to-transparent backdrop-blur-sm py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo animé */}
            <Link 
              to="/" 
              className="group relative flex items-center space-x-3"
            >
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full blur opacity-30 group-hover:opacity-70 transition-opacity duration-500"></div>
                
                {/* Logo container */}
                <div className={`relative w-12 h-12 rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 ${
                  isScrolled 
                    ? 'bg-gradient-to-br from-emerald-500 to-teal-500 shadow-2xl' 
                    : 'bg-white/10 backdrop-blur-md border border-white/20'
                }`}>
                  <span className={`font-bold text-xl ${
                    isScrolled ? 'text-white' : 'text-white drop-shadow-lg'
                  }`}>MR</span>
                  
                  {/* Animation dots */}
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-ping opacity-75"></div>
                  <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-teal-400 rounded-full animate-pulse"></div>
                </div>
              </div>
              
              <div className="hidden lg:block">
                <h1 className={`text-2xl font-bold bg-gradient-to-r ${activeColor} bg-clip-text text-transparent`}>
                  Mohamed Rannen
                </h1>
                <div className="flex items-center space-x-2">
                  <div className="w-16 h-0.5 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full"></div>
                  <p className={`text-xs font-medium ${
                    isScrolled ? 'text-gray-600' : 'text-emerald-100'
                  }`}>Développeur Full-Stack</p>
                </div>
              </div>
            </Link>

            {/* Navigation Items - Desktop */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    className="group relative px-1"
                  >
                    <div className={`px-6 py-3 rounded-xl transition-all duration-300 ${
                      isActive
                        ? `bg-gradient-to-r ${item.color} text-white shadow-xl`
                        : isScrolled
                          ? 'text-gray-700 hover:text-emerald-600'
                          : 'text-emerald-100 hover:text-white'
                    }`}>
                      <span className="font-medium relative z-10">
                        {item.label}
                      </span>
                      
                      {/* Hover underline effect */}
                      <div className={`absolute bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-0.5 rounded-full ${
                        isActive 
                          ? 'bg-white' 
                          : `bg-gradient-to-r ${item.color}`
                      } scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
                    </div>
                    
                    {/* Active indicator */}
                    {isActive && (
                      <div className="absolute top-0 right-0 w-2 h-2 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full animate-pulse"></div>
                    )}
                  </Link>
                );
              })}

              {/* Admin/Dashboard Button */}
              {isAuthenticated && (
                <Link
                  to="/admin"
                  className="ml-2 relative group"
                >
                  <div className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
                    <div className="flex items-center space-x-2">
                      <FaTachometerAlt className="animate-pulse" />
                      <span className="font-medium">Dashboard</span>
                    </div>
                    
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-300 -z-10"></div>
                  </div>
                </Link>
              )}

              {/* Profile Dropdown */}
              <div className="relative ml-2">
                {isAuthenticated ? (
                  <div className="relative">
                    <button
                      onClick={() => setIsProfileOpen(!isProfileOpen)}
                      className="flex items-center space-x-3 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:shadow-xl transition-all duration-300 group"
                    >
                      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                        <FaUser />
                      </div>
                      <span className="font-medium">Profil</span>
                      <FaCaretDown className={`transform transition-transform duration-300 ${
                        isProfileOpen ? 'rotate-180' : ''
                      }`} />
                      
                      {/* Online indicator */}
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white animate-pulse"></div>
                    </button>

                    {/* Dropdown Menu */}
                    {isProfileOpen && (
                      <>
                        <div 
                          className="fixed inset-0 z-40" 
                          onClick={() => setIsProfileOpen(false)}
                        ></div>
                        <div className="absolute right-0 mt-2 w-56 z-50 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 overflow-hidden animate-fadeIn">
                          <div className="p-2">
                            <div className="px-4 py-3 border-b border-emerald-100">
                              <p className="font-medium text-gray-900">Connecté</p>
                              <p className="text-xs text-emerald-600">Administrateur</p>
                            </div>
                            <button
                              onClick={handleLogout}
                              className="flex items-center space-x-3 w-full px-4 py-3 text-left text-gray-700 hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 hover:text-red-600 transition-all duration-300 rounded-xl my-1"
                            >
                              <FaSignOutAlt className="text-red-500" />
                              <span>Déconnexion</span>
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <Link
                    to="/login"
                    className="flex items-center space-x-3 px-6 py-3 rounded-xl bg-white text-gray-800 hover:bg-white/90 hover:shadow-xl transition-all duration-300 group border border-white/30 shadow-lg"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center text-white">
                      <FaUser />
                    </div>
                    <span className="font-medium">Connexion</span>
                    
                    {/* Hover glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10"></div>
                  </Link>
                )}
              </div>
            </div>

            {/* Menu Toggle Button - Mobile */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-3 rounded-2xl transition-all duration-300 relative ${
                isScrolled
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white'
                  : 'bg-white/10 backdrop-blur-md text-white border border-white/20'
              }`}
            >
              {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
              
              {/* Animation ring */}
              {!isOpen && (
                <div className="absolute inset-0 border-2 border-emerald-400/30 rounded-2xl animate-ping opacity-0"></div>
              )}
            </button>
          </div>
        </div>

        {/* Animated gradient border */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5">
          <div className="h-full bg-gradient-to-r from-transparent via-emerald-400 to-transparent animate-gradient-x"></div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fadeIn"
            onClick={() => setIsOpen(false)}
          ></div>
          
          {/* Menu Panel */}
          <div className="absolute top-0 right-0 h-full w-80 bg-gradient-to-b from-emerald-900 via-teal-900 to-cyan-900 animate-slideInRight">
            <div className="p-6 h-full flex flex-col">
              
              {/* Menu Header */}
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center space-x-3">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-300 flex items-center justify-center shadow-2xl">
                    <span className="text-white font-bold text-2xl">MR</span>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Mohamed Rannen</h2>
                    <p className="text-emerald-200 text-sm">Full-Stack Developer</p>
                  </div>
                </div>
              </div>

              {/* Menu Items */}
              <div className="flex-1 space-y-4">
                {navItems.map((item) => {
                  const isActive = currentPath === item.path;
                  return (
                    <Link
                      key={item.id}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center space-x-4 p-4 rounded-2xl transition-all duration-300 ${
                        isActive
                          ? `bg-gradient-to-r ${item.color} text-white shadow-xl`
                          : 'text-emerald-100 hover:bg-white/10'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        isActive ? 'bg-white/20' : 'bg-white/10'
                      }`}>
                        {item.id === 'accueil' && <FaHome />}
                        {item.id === 'about' && <FaUserCircle />}
                        {item.id === 'experience' && <FaBriefcase />}
                        {item.id === 'contact' && <FaPhone />}
                      </div>
                      <span className="font-medium text-lg">{item.label}</span>
                      {isActive && (
                        <div className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      )}
                    </Link>
                  );
                })}

                {/* Admin Link */}
                {isAuthenticated && (
                  <Link
                    to="/admin"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center space-x-4 p-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-xl mt-6"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                      <FaTachometerAlt />
                    </div>
                    <span className="font-medium text-lg">Dashboard</span>
                  </Link>
                )}

                {/* Auth Button */}
                <div className="mt-8">
                  {isAuthenticated ? (
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsOpen(false);
                      }}
                      className="w-full flex items-center justify-center space-x-3 p-4 rounded-2xl bg-gradient-to-r from-red-600 to-pink-600 text-white hover:shadow-xl transition-all duration-300"
                    >
                      <FaSignOutAlt />
                      <span className="font-medium">Déconnexion</span>
                    </button>
                  ) : (
                    <Link
                      to="/login"
                      onClick={() => setIsOpen(false)}
                      className="w-full flex items-center justify-center space-x-3 p-4 rounded-2xl bg-white text-gray-800 hover:bg-white/90 hover:shadow-xl transition-all duration-300 border border-white/30 shadow-lg"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center text-white">
                        <FaUser />
                      </div>
                      <span className="font-medium">Connexion</span>
                    </Link>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="pt-8 border-t border-white/20">
                <div className="text-center">
                  <p className="text-emerald-200 text-sm">Disponible pour vos projets</p>
                  <p className="text-emerald-300/50 text-xs mt-2">© 2024 Portfolio</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Spacer pour le fixed navbar */}
      <div className="h-24"></div>

      {/* Styles d'animation */}
      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slideInRight {
          animation: slideInRight 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default Navbar;