import emailjs from '@emailjs/browser';
export const sendEmail = async (formData) => {
  console.log('Données envoyées:', formData); // Pour debug
  try {
    const result = await emailjs.send(
      'service_48ljzn3',
      'template_gv1vsdn', 
      formData,
      'gds_feFOogXr9IZzw'
    );
    console.log('Email envoyé avec succès:', result);
    return { success: true };
  } catch (error) {
    console.error('Erreur détaillée:', error);
    return { success: false };
  }
};