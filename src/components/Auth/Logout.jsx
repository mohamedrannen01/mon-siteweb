// components/Auth/Logout.jsx (AMÉLIORÉ)
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // Nettoyer le localStorage
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    
    // Déclencher un événement pour synchroniser
    window.dispatchEvent(new Event('storage'));
    
    // Rediriger vers la page d'accueil
    navigate('/', { replace: true });
    
    // Recharger pour mettre à jour l'authentification
    setTimeout(() => {
      window.location.reload();
    }, 100);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-emerald-600 mx-auto mb-6"></div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Déconnexion en cours</h2>
        <p className="text-gray-600">Redirection vers l'accueil...</p>
      </div>
    </div>
  );
}

export default Logout;