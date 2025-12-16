import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaCommentDots, FaCheckCircle, FaPaperPlane, FaExclamationTriangle, FaPhone, FaMapMarkerAlt, FaLinkedin , FaClock } from 'react-icons/fa';
import { sendEmail } from '../../Services/emailservice';
import { createFormSubmission } from '../../api/formSubmissionsApi';
const ContactForm = () => {
  const [formValid, setFormValid] = useState({
    nom: false,
    email: false,
    message: false,
    priorité: true,
    send: false,
    sended: false,
    sending: false
  });

  const errorMessage = {
    nom: "Le nom doit contenir au moins 3 caractères",
    email: "Merci d'entrer un email valide",
    message: "Le message doit contenir au moins 10 caractères"
  };

  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    message: "",
    priorité: "moyenne",
  });

  const [touched, setTouched] = useState({
    nom: false,
    email: false,
    message: false
  });

  const verificationFormulaire = () => {
    const newValidState = {
      nom: formData.nom.length >= 3,
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email),
      message: formData.message.length >= 10,
      priorité: true,
    };

    const allValid = newValidState.nom && newValidState.email && newValidState.message;

    setFormValid({
      ...formValid,
      ...newValidState,
      send: allValid
    });

    return allValid;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    
    if (touched[e.target.name]) {
      setTimeout(() => verificationFormulaire(), 100);
    }
  };

  const handleBlur = (fieldName) => {
    setTouched({ ...touched, [fieldName]: true });
    verificationFormulaire();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!verificationFormulaire()) {
      return;
    }

    setFormValid({ ...formValid, sending: true });

    try {

      await createFormSubmission({
        ...formData,
        createdAt: new Date().toISOString(),
        status: 'new',// new | in-progress | done
      });

      const result = await sendEmail(formData);
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log("Résultat : ", result);
      
      setFormValid({ ...formValid, sended: true, sending: false });
      
      setFormData({
        nom: "",
        email: "",
        message: "",
        priorité: "moyenne",
      });
      
      setTouched({
        nom: false,
        email: false,
        message: false
      });

      setTimeout(() => {
        setFormValid({
          nom: false,
          email: false,
          message: false,
          priorité: true,
          send: false,
          sended: false,
          sending: false
        });
      }, 5000);
  } catch (error) {
    console.error("Erreur:", error);
    alert("Erreur lors de l'envoi de l'email");
    setFormValid({ ...formValid, sending: false });
  }
    
  };

  return (
    <section className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-24 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Success Message */}
        {formValid.sended && (
          <div className="mb-8 bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-500 p-8 rounded-2xl shadow-2xl animate-fade-in">
            <div className="flex items-center gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                  <FaCheckCircle className="text-3xl text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-emerald-800 mb-2">
                  Message envoyé avec succès ! 🎉
                </h3>
                <p className="text-emerald-600 text-lg">
                  Merci pour votre message. Je vous répondrai dans les plus brefs délais.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Parlons de votre <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">projet</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Remplissez le formulaire ci-dessous et je vous répondrai dans les 24 heures
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-emerald-100 hover-lift">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                  <FaUser className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Mohamed Rannen</h3>
                  <p className="text-emerald-600 font-medium">Développeur Full-Stack</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-xl hover:bg-emerald-100 transition">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-emerald-600">
                    <FaEnvelope className="text-lg" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-gray-900 font-semibold">rannenmed@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-xl hover:bg-emerald-100 transition">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-emerald-600">
                    <FaPhone className="text-lg" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Téléphone</p>
                    <p className="text-gray-900 font-semibold">+216 44 930 646</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-xl hover:bg-emerald-100 transition">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-emerald-600">
                    <FaMapMarkerAlt className="text-lg" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Adresse</p>
                    <p className="text-gray-900 font-semibold">Sfax, Route MHARZA Km 1,5</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-xl hover:bg-emerald-100 transition">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-emerald-600">
                    <FaClock className="text-lg" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Disponibilité</p>
                    <p className="text-gray-900 font-semibold">Lun - Ven : 9h - 18h</p>
                  </div>
                </div>
              </div>

              {/* Quick Response */}
              <div className="mt-8 p-6 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-2xl">
                <p className="text-emerald-700 font-semibold mb-2">⚡ Réponse rapide</p>
                <p className="text-sm text-gray-600">
                  Je m'engage à vous répondre dans les 24 heures ouvrables
                </p>
              </div>
            </div>

            {/* Why Choose Me */}
            <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl shadow-xl p-8 text-white">
              <h3 className="text-xl font-bold mb-6">Pourquoi me choisir ?</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    ✓
                  </div>
                  <span>Code propre et maintenable</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    ✓
                  </div>
                  <span>Support 24/7 disponible</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    ✓
                  </div>
                  <span>Livraison dans les délais</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    ✓
                  </div>
                  <span>Solutions sur mesure</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Form Container */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-emerald-100 hover-lift">
              
              {/* Form Header */}
              <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-10 py-12 text-center">
                <h2 className="text-4xl font-bold text-white mb-4">Contactez-moi</h2>
                <p className="text-emerald-100 text-xl">
                  Remplissez ce formulaire et je vous répondrai rapidement
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-10 space-y-8">
                
                {/* Nom */}
                <div className="group">
                  <label htmlFor="nom" className="flex items-center gap-3 text-lg font-semibold text-gray-700 mb-3 group-hover:text-emerald-700 transition">
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center group-hover:bg-emerald-200 transition">
                      <FaUser className="text-emerald-600" />
                    </div>
                    Nom et Prénom
                  </label>
                  <input
                    type="text"
                    id="nom"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    onBlur={() => handleBlur('nom')}
                    className={`w-full px-6 py-4 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 text-lg text-black ${
                      touched.nom
                        ? formValid.nom
                          ? 'border-emerald-500 focus:ring-emerald-200 bg-emerald-50'
                          : 'border-rose-500 focus:ring-rose-200 bg-rose-50'
                        : 'border-emerald-200 focus:border-emerald-500 focus:ring-emerald-200'
                    }`}
                    placeholder="Votre nom complet"
                    required
                  />
                  {touched.nom && !formValid.nom && (
                    <div className="flex items-center gap-2 mt-3 text-rose-600">
                      <FaExclamationTriangle />
                      <span>{errorMessage.nom}</span>
                    </div>
                  )}
                  {touched.nom && formValid.nom && (
                    <div className="flex items-center gap-2 mt-3 text-emerald-600">
                      <FaCheckCircle />
                      <span className="font-medium">Nom valide ✓</span>
                    </div>
                  )}
                </div>

                {/* Email */}
                <div className="group">
                  <label htmlFor="email" className="flex items-center gap-3 text-lg font-semibold text-gray-700 mb-3 group-hover:text-emerald-700 transition">
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center group-hover:bg-emerald-200 transition ">
                      <FaEnvelope className="text-emerald-600" />
                    </div>
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={() => handleBlur('email')}
                    className={`w-full px-6 py-4 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 text-lg text-black ${
                      touched.email
                        ? formValid.email
                          ? 'border-emerald-500 focus:ring-emerald-200 bg-emerald-50'
                          : 'border-rose-500 focus:ring-rose-200 bg-rose-50'
                        : 'border-emerald-200 focus:border-emerald-500 focus:ring-emerald-200'
                    }`}
                    placeholder="votre.email@exemple.com"
                    required
                  />
                  {touched.email && !formValid.email && (
                    <div className="flex items-center gap-2 mt-3 text-rose-600">
                      <FaExclamationTriangle />
                      <span>{errorMessage.email}</span>
                    </div>
                  )}
                  {touched.email && formValid.email && (
                    <div className="flex items-center gap-2 mt-3 text-emerald-600">
                      <FaCheckCircle />
                      <span className="font-medium">Email valide ✓</span>
                    </div>
                  )}
                </div>

                {/* Message */}
                <div className="group">
                  <label htmlFor="message" className="flex items-center gap-3 text-lg font-semibold text-gray-700 mb-3 group-hover:text-emerald-700 transition">
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center group-hover:bg-emerald-200 transition">
                      <FaCommentDots className="text-emerald-600" />
                    </div>
                    Votre Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={() => handleBlur('message')}
                    rows="8"
                    className={`w-full px-6 py-4 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 resize-none text-lg text-black ${
                      touched.message
                        ? formValid.message
                          ? 'border-emerald-500 focus:ring-emerald-200 bg-emerald-50'
                          : 'border-rose-500 focus:ring-rose-200 bg-rose-50'
                        : 'border-emerald-200 focus:border-emerald-500 focus:ring-emerald-200'
                    }`}
                    placeholder="Décrivez votre projet, vos besoins ou posez-moi vos questions..."
                    required
                  />
                  {touched.message && !formValid.message && (
                    <div className="flex items-center gap-2 mt-3 text-rose-600">
                      <FaExclamationTriangle />
                      <span>{errorMessage.message}</span>
                    </div>
                  )}
                  {touched.message && formValid.message && (
                    <div className="flex items-center gap-2 mt-3 text-emerald-600">
                      <FaCheckCircle />
                      <span className="font-medium">Message valide ✓</span>
                    </div>
                  )}
                </div>

                {/* Priorité */}
                <div>
                  <label htmlFor="priorité" className="block text-lg font-semibold text-gray-700 mb-3">
                    Priorité du message
                  </label>
                  <select
                    name="priorité"
                    id="priorité"
                    onChange={handleChange}
                    value={formData.priorité}
                    className="w-full px-6 py-4 rounded-xl border-2 border-emerald-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-200 focus:outline-none transition-all duration-300 cursor-pointer text-lg bg-white hover:bg-emerald-50 text-black"
                  >
                    <option value="haute" className="py-2">🔴 Haute - Urgent (réponse sous 12h)</option>
                    <option value="moyenne" className="py-2">🟡 Moyenne - Normal (réponse sous 24h)</option>
                    <option value="basse" className="py-2">🟢 Basse - Non urgent (réponse sous 48h)</option>
                  </select>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!formValid.send || formValid.sending}
                  className={`w-full py-5 rounded-xl font-bold text-xl transition-all duration-300 flex items-center justify-center gap-4 mt-10 ${
                    formValid.send && !formValid.sending
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-xl hover:shadow-2xl hover:scale-105 hover-lift'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {formValid.sending ? (
                    <>
                      <div className="animate-spin rounded-full h-7 w-7 border-b-2 border-white"></div>
                      <span>Envoi en cours...</span>
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="text-2xl" />
                      <span>Envoyer le message</span>
                    </>
                  )}
                </button>

                {/* Form Info */}
                <div className="text-center pt-6 border-t border-emerald-100">
                  <p className="text-gray-500">
                    <span className="font-semibold text-emerald-600">Vos données sont protégées</span> - Je m'engage à ne jamais les partager
                  </p>
                </div>
              </form>
            </div>

            {/* Response Time */}
            <div className="mt-8 p-8 bg-gradient-to-r from-white to-emerald-50 rounded-2xl shadow-lg border border-emerald-100">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">⚡ Temps de réponse moyen</h3>
                  <p className="text-gray-600">Moins de 24 heures pour la plupart des messages</p>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-bold text-emerald-600">24h</p>
                  <p className="text-sm text-gray-500">Garanti</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Ou contactez-moi via</h3>
          <div className="flex justify-center gap-8">
            <a 
              href="https://github.com/mohamedrannen01" 
              className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center text-white hover:scale-110 hover:shadow-2xl transition-all duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a 
              href="https://linkedin.com/in/mohamed-rannen-24bba5267/" 
              className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white hover:scale-110 hover:shadow-2xl transition-all duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="text-2xl" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;