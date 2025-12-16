// App.jsx - VERSION FINALE CORRIGÉE ET COMPLÈTE
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Layouts
import Layout from './Pages/Layout';
import AdminLayout from './components/Admin/AdminLayout';

// Composants Publics
import Hero from './components/Accueil/Hero';
import About from './components/Accueil/About';
import Experience from './components/Accueil/Experience';
import ContactForm from './components/Formulaire/Formulaire';

// Pages Projets Publiques
import ProjectsList from './Pages/Projectslist'; // Ajouté
import ProjectDetails from './Pages/ProjecteDetails'; // Ajouté

// Composants Auth
import Login from './components/Auth/Login';
import Logout from './components/Auth/Logout';

// Composants Admin
import Dashboard from './components/Admin/Dashboard';
import Users from './components/Admin/User';
import Statistics from './components/Admin/Statistics';
import Settings from './components/Admin/Settings';
import AdminFormSubmissions from './components/Admin/AdminFormSubmissions';
import ProjectsAdminPage from './components/Admin/ProjectsAdminPage';

// Protection
import ProtectedRoute from './components/Admin/ProtectedRoute';

// 404
import NotFound from './components/Accueil/NotFound';

// Fonction utilitaire pour vérifier l'authentification
const checkAuth = () => {
  return Boolean(localStorage.getItem('authToken'));
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Routes Publiques avec Layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Hero />} />
          <Route path="about" element={<About />} />
          <Route path="experience" element={<Experience />} />
          <Route path="contact" element={<ContactForm />} />
          <Route path="projects" element={<ProjectsList />} />
          <Route path="projects/:id" element={<ProjectDetails />} />
          
          {/* Route Login avec redirection si déjà connecté */}
          <Route path="login" element={
            checkAuth() ? (
              <Navigate to="/admin" replace />
            ) : (
              <Login />
            )
          } />
        </Route>

        {/* Route Logout */}
        <Route path="/logout" element={<Logout />} />

        {/* Routes Admin Protégées */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="projects" element={<ProjectsAdminPage />} />
          <Route path="users" element={<Users />} />
          <Route path="statistics" element={<Statistics />} />
          <Route path="settings" element={<Settings />} />
          <Route path="forms" element={<AdminFormSubmissions />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;