// src/components/Admin/Projects/ProjectForm.jsx
import React, { useState, useEffect, useRef } from 'react';
import { 
  FaTimes, FaSave, FaLink, FaGithub, FaImage, 
  FaCalendarAlt, FaTag, FaTextHeight 
} from 'react-icons/fa';

const ProjectForm = ({ initialProject, onSubmit, onCancel, loading }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    techStack: [],
    githubUrl: '',
    liveUrl: '',
    imageUrl: '',
    status: 'draft',
  });

  const [techInput, setTechInput] = useState('');
  const [errors, setErrors] = useState({});
  const titleRef = useRef(null);

  useEffect(() => {

    
    // Focus sur le champ} titre
    if (titleRef.current) {
      setTimeout(() => {
        titleRef.current.focus();
      }, 100);
    }
  }, [initialProject]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Le titre est obligatoire';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'La description est obligatoire';
    } else if (formData.description.length < 10) {
      newErrors.description = 'La description doit faire au moins 10 caractères';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const result = await onSubmit(formData);
    
    if (result?.success) {
      // Réinitialiser le formulaire après succès si création
      if (!initialProject) {
        setFormData({
          title: '',
          description: '',
          techStack: [],
          githubUrl: '',
          liveUrl: '',
          imageUrl: '',
          status: 'draft',
        });
        setTechInput('');
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Effacer l'erreur quand l'utilisateur tape
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleAddTech = () => {
    if (techInput.trim() && !formData.techStack.includes(techInput.trim())) {
      setFormData(prev => ({
        ...prev,
        techStack: [...prev.techStack, techInput.trim()]
      }));
      setTechInput('');
    }
  };

  const handleRemoveTech = (techToRemove) => {
    setFormData(prev => ({
      ...prev,
      techStack: prev.techStack.filter(tech => tech !== techToRemove)
    }));
  };

  const handleTechKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTech();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* En-tête du formulaire */}
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {initialProject ? 'Modifier le projet' : 'Créer un nouveau projet'}
          </h2>
          <p className="text-gray-600 text-sm mt-1">
            Remplissez les informations de votre projet
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="text-gray-400 hover:text-gray-600 transition"
          title="Fermer"
        >
          <FaTimes className="text-xl" />
        </button>
      </div>

      {/* Grille en 2 colonnes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Colonne gauche */}
        <div className="space-y-6">
          {/* Titre */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="flex items-center gap-2">
                <FaTextHeight className="text-emerald-500" />
                Titre du projet *
              </span>
            </label>
            <input
              ref={titleRef}
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border ${
                errors.title ? 'border-red-300' : 'border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent`}
              placeholder="Ex: Application E-commerce"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-600">{errors.title}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="6"
              className={`w-full px-4 py-3 rounded-lg border ${
                errors.description ? 'border-red-300' : 'border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none`}
              placeholder="Décrivez votre projet en détail..."
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description}</p>
            )}
            <div className="mt-1 text-xs text-gray-500">
              {formData.description.length} caractères
            </div>
          </div>

          {/* Technologies */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="flex items-center gap-2">
                <FaTag className="text-emerald-500" />
                Technologies utilisées
              </span>
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyPress={handleTechKeyPress}
                className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                placeholder="Ex: React, Node.js, MongoDB"
              />
              <button
                type="button"
                onClick={handleAddTech}
                className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition"
              >
                Ajouter
              </button>
            </div>
            
            {/* Liste des technologies */}
            <div className="flex flex-wrap gap-2">
              {formData.techStack.map((tech, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-sm"
                >
                  {tech}
                  <button
                    type="button"
                    onClick={() => handleRemoveTech(tech)}
                    className="text-emerald-600 hover:text-emerald-800 ml-1"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Colonne droite */}
        <div className="space-y-6">
          {/* URL GitHub */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="flex items-center gap-2">
                <FaGithub className="text-gray-700" />
                URL GitHub
              </span>
            </label>
            <input
              type="url"
              name="githubUrl"
              value={formData.githubUrl}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              placeholder="https://github.com/votre-nom/votre-projet"
            />
          </div>

          {/* URL du site */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="flex items-center gap-2">
                <FaLink className="text-blue-500" />
                URL du site (si en ligne)
              </span>
            </label>
            <input
              type="url"
              name="liveUrl"
              value={formData.liveUrl}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              placeholder="https://votre-site.com"
            />
          </div>

          {/* URL de l'image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="flex items-center gap-2">
                <FaImage className="text-purple-500" />
                URL de l'image
              </span>
            </label>
            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              placeholder="https://example.com/image.jpg"
            />
            
            {/* Aperçu de l'image */}
            {formData.imageUrl && (
              <div className="mt-3">
                <p className="text-sm text-gray-600 mb-2">Aperçu :</p>
                <div className="w-full h-40 rounded-lg overflow-hidden border border-gray-200">
                  <img
                    src={formData.imageUrl}
                    alt="Aperçu"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="%239CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>';
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Statut */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="flex items-center gap-2">
                <FaCalendarAlt className="text-orange-500" />
                Statut du projet
              </span>
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white"
            >
              <option value="draft">📝 Brouillon</option>
              <option value="online">✅ En ligne</option>
              <option value="archived">📦 Archivé</option>
            </select>
            
            {/* Explications des statuts */}
            <div className="mt-2 text-xs text-gray-500 space-y-1">
              {formData.status === 'draft' && (
                <p>Le projet est en cours de développement, non visible au public</p>
              )}
              {formData.status === 'online' && (
                <p>Le projet est publié et visible par tous</p>
              )}
              {formData.status === 'archived' && (
                <p>Le projet n'est plus maintenu, visible en lecture seule</p>
              )}
            </div>
          </div>

          {/* Aperçu des dates */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Informations temporelles</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Date de création :</span>
                <span className="font-medium">
                  {initialProject?.createdAt 
                    ? new Date(initialProject.createdAt).toLocaleDateString('fr-FR')
                    : 'À la sauvegarde'
                  }
                </span>
              </div>
              <div className="flex justify-between">
                <span>Dernière modification :</span>
                <span className="font-medium">
                  {initialProject?.updatedAt 
                    ? new Date(initialProject.updatedAt).toLocaleDateString('fr-FR')
                    : 'À la sauvegarde'
                  }
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Boutons d'action */}
      <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
        >
          Annuler
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              <span>Enregistrement...</span>
            </>
          ) : (
            <>
              <FaSave />
              <span>{initialProject ? 'Mettre à jour' : 'Créer le projet'}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default ProjectForm;