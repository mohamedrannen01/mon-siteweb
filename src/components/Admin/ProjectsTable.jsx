// src/components/Admin/Projects/ProjectsTable.jsx
import React from 'react';
import { 
  FaEdit, FaTrash, FaExternalLinkAlt, FaEye, 
  FaCode, FaCalendarAlt, FaTag 
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ProjectsTable = ({ projects, loading, onEdit, onDelete, emptyMessage }) => {
  if (loading) {
    return (
      <div className="p-12 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        <p className="mt-4 text-gray-600">Chargement des projets...</p>
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="p-12 text-center">
        <div className="w-24 h-24 mx-auto text-gray-300 mb-4">
          <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">Aucun projet</h3>
        <p className="text-gray-500">{emptyMessage || "Commencez par créer votre premier projet"}</p>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'archived': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'online': return 'En ligne';
      case 'draft': return 'Brouillon';
      case 'archived': return 'Archivé';
      default: return status;
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Projet
            </th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Technologies
            </th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Statut
            </th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Dates
            </th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {projects.map((project) => (
            <tr 
              key={project.id} 
              className="hover:bg-gray-50 transition-colors duration-150"
            >
              {/* Colonne Projet */}
              <td className="px-6 py-4">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-12 w-12">
                    {project.imageUrl ? (
                      <img
                        className="h-12 w-12 rounded-lg object-cover"
                        src={project.imageUrl}
                        alt={project.title}
                      />
                    ) : (
                      <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                        <span className="text-white font-bold text-lg">
                          {project.title?.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">
                      {project.title}
                    </div>
                    <div className="text-sm text-gray-500 line-clamp-2 max-w-xs">
                      {project.description}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-gray-500 hover:text-emerald-600 flex items-center gap-1"
                          title="Voir sur GitHub"
                        >
                          <FaCode className="text-xs" />
                          <span>GitHub</span>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-gray-500 hover:text-emerald-600 flex items-center gap-1"
                          title="Voir le site"
                        >
                          <FaExternalLinkAlt className="text-xs" />
                          <span>Site</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </td>

              {/* Colonne Technologies */}
              <td className="px-6 py-4">
                <div className="flex flex-wrap gap-1">
                  {project.techStack?.slice(0, 3).map((tech, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800"
                    >
                      <FaTag className="mr-1 text-xs" />
                      {tech}
                    </span>
                  ))}
                  {project.techStack?.length > 3 && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>
              </td>

              {/* Colonne Statut */}
              <td className="px-6 py-4">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                  {getStatusText(project.status)}
                </span>
              </td>

              {/* Colonne Dates */}
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <div className="flex flex-col">
                  {project.createdAt && (
                    <div className="flex items-center gap-1 mb-1">
                      <FaCalendarAlt className="text-gray-400 text-xs" />
                      <span>
                        {new Date(project.createdAt).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                  )}
                  {project.updatedAt && (
                    <div className="flex items-center gap-1">
                      <FaEye className="text-gray-400 text-xs" />
                      <span>
                        Modifié: {new Date(project.updatedAt).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                  )}
                </div>
              </td>

              {/* Colonne Actions */}
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onEdit(project)}
                    className="text-indigo-600 hover:text-indigo-900 p-2 rounded-lg hover:bg-indigo-50 transition"
                    title="Modifier"
                  >
                    <FaEdit />
                  </button>
                  
                  <Link
                    to={`/projects/${project.id}`}
                    target="_blank"
                    className="text-emerald-600 hover:text-emerald-900 p-2 rounded-lg hover:bg-emerald-50 transition"
                    title="Voir en public"
                  >
                    <FaEye />
                  </Link>
                  
                  <button
                    onClick={() => onDelete(project.id)}
                    className="text-red-600 hover:text-red-900 p-2 rounded-lg hover:bg-red-50 transition"
                    title="Supprimer"
                  >
                    <FaTrash />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProjectsTable;