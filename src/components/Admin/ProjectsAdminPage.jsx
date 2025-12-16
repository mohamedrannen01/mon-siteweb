// src/components/Admin/Projects/ProjectsAdminPage.jsx
import React, { useState, useEffect, useCallback } from 'react';
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject
} from '../../api/projectsApi';
import ProjectsTable from './ProjectsTable';
import ProjectForm from './ProjectForm';
import ProjectFilters from './ProjectFilters';
import { FaPlus, FaSync, FaSearch } from 'react-icons/fa';

const ProjectsAdminPage = () => {
  // États principaux
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingProject, setEditingProject] = useState(null);
  const [showForm, setShowForm] = useState(false);
  
  // États de filtrage et recherche
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');

  // Chargement initial des projets
  const loadProjects = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getProjects();
      setProjects(data);
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement des projets');
      console.error('Erreur:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  // Recherche de projets
  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      loadProjects();
      return;
    }
    
    // Recherche client-side (car searchProjects n'existe pas dans votre API)
    const filtered = projects.filter(project => {
      const query = searchQuery.toLowerCase();
      return (
        project.title?.toLowerCase().includes(query) ||
        project.description?.toLowerCase().includes(query) ||
        project.techStack?.some(tech => 
          tech.toLowerCase().includes(query)
        )
      );
    });
    
    setProjects(filtered);
  };

  // Création d'un projet
  const handleCreate = async (projectData) => {
    try {
      setLoading(true);
      const created = await createProject({
        ...projectData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      
      setProjects(prev => [created, ...prev]);
      setShowForm(false);
      setEditingProject(null);
      
      return { success: true, message: 'Projet créé avec succès!' };
    } catch (err) {
      setError(err.message);
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Mise à jour d'un projet
  const handleUpdate = async (id, projectData) => {
    try {
      setLoading(true);
      const updated = await updateProject(id, {
        ...projectData,
        updatedAt: new Date().toISOString()
      });
      
      setProjects(prev =>
        prev.map(project => (project.id === id ? updated : project))
      );
      setEditingProject(null);
      setShowForm(false);
      
      return { success: true, message: 'Projet mis à jour avec succès!' };
    } catch (err) {
      setError(err.message);
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Suppression d'un projet
  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) {
      return;
    }

    try {
      setLoading(true);
      await deleteProject(id);
      setProjects(prev => prev.filter(project => project.id !== id));
      
      // Afficher une notification de succès
      alert('Projet supprimé avec succès!');
    } catch (err) {
      setError(err.message);
      alert('Erreur lors de la suppression du projet');
    } finally {
      setLoading(false);
    }
  };

  // Gestion de l'édition
  const handleEdit = (project) => {
    setEditingProject(project);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Annulation de l'édition/création
  const handleCancel = () => {
    setEditingProject(null);
    setShowForm(false);
  };

  // Filtrage des projets
  const filteredProjects = projects.filter(project => {
    // Filtre par statut
    if (statusFilter !== 'all' && project.status !== statusFilter) {
      return false;
    }
    
    // Filtre par recherche
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        project.title?.toLowerCase().includes(query) ||
        project.description?.toLowerCase().includes(query) ||
        project.techStack?.some(tech => 
          tech.toLowerCase().includes(query)
        )
      );
    }
    
    return true;
  });

  // Tri des projets
  const sortedProjects = [...filteredProjects].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    // Gestion des dates
    if (sortBy === 'createdAt' || sortBy === 'updatedAt') {
      aValue = new Date(aValue || 0);
      bValue = new Date(bValue || 0);
    }
    
    // Gestion des tableaux (techStack)
    if (Array.isArray(aValue)) {
      aValue = aValue.length;
      bValue = bValue.length;
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  // Statistiques
  const stats = {
    total: projects.length,
    online: projects.filter(p => p.status === 'online').length,
    draft: projects.filter(p => p.status === 'draft').length,
    archived: projects.filter(p => p.status === 'archived').length,
  };

  return (
    <div className="space-y-8 text-black">
      {/* En-tête avec statistiques */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-black">Gestion des Projets</h1>
            <p className="text-gray-600 mt-2">
              Gérez tous vos projets depuis cet espace d'administration
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={handleSearch}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition"
              title="Rechercher"
            >
              <FaSearch />
              <span className="hidden md:inline">Rechercher</span>
            </button>
            
            <button
              onClick={loadProjects}
              className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              title="Actualiser"
            >
              <FaSync />
              <span className="hidden md:inline">Actualiser</span>
            </button>
            
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              <FaPlus />
              <span className="hidden md:inline">Nouveau Projet</span>
              <span className="md:hidden">Nouveau</span>
            </button>
          </div>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl shadow border border-emerald-100">
            <p className="text-sm text-gray-500 mb-1">Total</p>
            <p className="text-3xl font-bold text-black">{stats.total}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow border border-emerald-100">
            <p className="text-sm text-gray-500 mb-1">En ligne</p>
            <p className="text-3xl font-bold text-green-600">{stats.online}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow border border-emerald-100">
            <p className="text-sm text-gray-500 mb-1">Brouillons</p>
            <p className="text-3xl font-bold text-yellow-600">{stats.draft}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow border border-emerald-100">
            <p className="text-sm text-gray-500 mb-1">Archivés</p>
            <p className="text-3xl font-bold text-gray-600">{stats.archived}</p>
          </div>
        </div>
      </div>

      {/* Filtres et recherche */}
      <ProjectFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        onSearch={handleSearch}
      />

      {/* Formulaire (conditionnel) */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
          <ProjectForm
            initialProject={editingProject}
            onSubmit={editingProject ? 
              (data) => handleUpdate(editingProject.id, data) : 
              handleCreate
            }
            onCancel={handleCancel}
            loading={loading}
          />
        </div>
      )}

      {/* Tableau des projets */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 m-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        <ProjectsTable
          projects={sortedProjects}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          emptyMessage={searchQuery ? "Aucun projet ne correspond à votre recherche" : "Aucun projet pour le moment"}
        />
      </div>

      {/* Pagination (optionnel) */}
      {sortedProjects.length > 0 && (
        <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow border border-gray-200">
          <div className="text-sm text-gray-600">
            Affichage de {sortedProjects.length} projet{sortedProjects.length > 1 ? 's' : ''}
          </div>
          <div className="flex items-center gap-2">
            {/* Boutons de pagination ici */}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsAdminPage;