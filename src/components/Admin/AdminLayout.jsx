// components/Admin/AdminLayout.jsx (VERSION CORRIGÉE)
import React from 'react';
import { FaProjectDiagram } from 'react-icons/fa';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { FaHome, FaUsers, FaCog, FaChartBar, FaSignOutAlt, FaUser } from 'react-icons/fa';

const AdminLayout = () => {
  const navigate = useNavigate();
  
  const handleLogout = () => {
    // Nettoyer toutes les données d'authentification
    localStorage.removeItem('authToken');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('userRole');
    
    // Déclencher un événement pour notifier le Navbar
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'authToken',
      oldValue: localStorage.getItem('authToken'),
      newValue: null
    }));
    
    // Rediriger vers la page d'accueil
    navigate('/', { replace: true });
    
    // Forcer un rechargement complet pour s'assurer que tout est réinitialisé
    setTimeout(() => {
      window.location.reload();
    }, 100);
  };

  // Récupérer l'email de l'utilisateur connecté
  const userEmail = localStorage.getItem('userEmail') || 'Admin';

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-emerald-50">
      {/* Sidebar Admin */}
      <aside className="w-64 bg-gradient-to-b from-emerald-900 to-teal-900 text-white">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-300 rounded-xl flex items-center justify-center">
              <FaUser className="text-xl" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Admin Panel</h2>
              <p className="text-emerald-200 text-sm">Connecté en tant que</p>
              <p className="text-emerald-100 text-sm font-medium">{userEmail}</p>
            </div>
          </div>
        </div>
        
        <nav className="mt-6">
          <Link
            to="/admin"
            className="flex items-center gap-3 px-6 py-3 hover:bg-emerald-800/50 transition group"
          >
            <FaHome className="group-hover:scale-110 transition" />
            <span>Dashboard</span>
          </Link>
          <Link
            to="/admin/users"
            className="flex items-center gap-3 px-6 py-3 hover:bg-emerald-800/50 transition group"
          >
            <FaUsers className="group-hover:scale-110 transition" />
            <span>Utilisateurs</span>
          </Link>
          <Link
            to="/admin/statistics"
            className="flex items-center gap-3 px-6 py-3 hover:bg-emerald-800/50 transition group"
          >
            <FaChartBar className="group-hover:scale-110 transition" />
            <span>Statistiques</span>
          </Link>
          <Link
            to="/admin/settings"
            className="flex items-center gap-3 px-6 py-3 hover:bg-emerald-800/50 transition group"
          >
            <FaCog className="group-hover:scale-110 transition" />
            <span>Paramètres</span>
          </Link>

          <Link
          to="/admin/forms"
          className="flex items-center gap-3 px-6 py-3 hover:bg-gray-800
          transition"
          >
          <FaChartBar />
          Soumission des Formulaires
          </Link>

          <Link
            to="/admin/projects"
            className="flex items-center gap-3 px-6 py-3 hover:bg-emerald-800/50 transition group"
          >
            <FaProjectDiagram className="group-hover:scale-110 transition" />
            <span>Projets</span>
          </Link>
          
          <div className="mt-12 px-6">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 w-full bg-gradient-to-r from-red-600 to-pink-600 rounded-xl hover:from-red-700 hover:to-pink-700 transition shadow-lg hover:shadow-xl"
            >
              <FaSignOutAlt />
              <span>Déconnexion</span>
            </button>
            
            <Link
              to="/"
              className="flex items-center gap-3 px-4 py-3 mt-3 w-full bg-gradient-to-r from-gray-700 to-gray-800 rounded-xl hover:from-gray-800 hover:to-gray-900 transition"
            >
              ← Retour au site
            </Link>
          </div>
        </nav>
      </aside>
      
      {/* Contenu Admin */}
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;