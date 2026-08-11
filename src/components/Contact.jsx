import React, { useState } from 'react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';

// Contact details defined in constants for easy future updates
const CONTACT_EMAIL = "rfloresr@unsm.edu.pe";
const SOCIAL_FACEBOOK = "#";
const SOCIAL_INSTAGRAM = "#";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Visual-only simulation of a submit
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });

    // Clear notification after 6 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 6000);
  };

  return (
    <section id="contacto" className="contact-section section-padding">
      <div className="container contact-container">
        {/* Left column: Contact info */}
        <div className="contact-info">
          <span className="badge">Contacto</span>
          <h2 className="contact-title">Conecta con Chazuta Ancestral</h2>
          <p className="contact-text">
            ¿Deseas conocer más sobre nuestra cerámica y las asociaciones artesanales? Escríbenos directamente o síguenos en nuestras redes sociales para mantenerte al tanto de las novedades y visitas al taller.
          </p>

          <div className="contact-methods">
            <div className="contact-method-item">
              <div className="contact-icon-box">
                <Mail size={20} />
              </div>
              <div className="contact-method-detail">
                <h4>Correo electrónico</h4>
                <a href={`mailto:${CONTACT_EMAIL}`} className="contact-email-link">
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Contact Form */}
        <div className="contact-form-container">
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3 className="form-title">Envíanos un mensaje</h3>

            <div className="form-group">
              <label htmlFor="name">Nombre completo</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Escribe tu nombre"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Correo electrónico</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="ejemplo@correo.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Mensaje</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="¿En qué podemos ayudarte?"
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary form-submit-btn">
              <Send size={16} />
              Enviar mensaje
            </button>

            {/* Visual feedback notice */}
            {isSubmitted && (
              <div className="form-feedback animate-fade-in">
                <CheckCircle2 size={18} className="feedback-icon" />
                <p>Gracias por tu interés. Esta función estará disponible próximamente.</p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
