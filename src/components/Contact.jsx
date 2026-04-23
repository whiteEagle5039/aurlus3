import { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { portfolioApi } from '../services/api';
import { useLang } from '../context/LangContext';
import BackButton from './BackButton';
import './Contact.css';

export default function Contact() {
  const { locale } = useLang();
  const { data } = useFetch(() => portfolioApi.getProfile(locale), [locale]);
  const profile = data?.data;

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'
  const [errors, setErrors] = useState({});

  const t = {
    fr: {
      tag: 'Contact', title: 'Travaillons ensemble',
      desc: 'Vous avez un projet ? N\'hésitez pas à me contacter.',
      name: 'Nom complet', email: 'Email', subject: 'Sujet', message: 'Message',
      send: 'Envoyer le message', sending: 'Envoi en cours...',
      success: 'Message envoyé ! Je vous répondrai bientôt.',
      error: 'Une erreur est survenue. Veuillez réessayer.',
      placeholderName: 'Jean Dupont',
      placeholderEmail: 'jean@exemple.com',
      placeholderSubject: 'Proposition de projet',
      placeholderMsg: 'Décrivez votre projet ou votre demande...',
    },
    en: {
      tag: 'Contact', title: "Let's work together",
      desc: 'Have a project in mind? Feel free to reach out.',
      name: 'Full name', email: 'Email', subject: 'Subject', message: 'Message',
      send: 'Send message', sending: 'Sending...',
      success: 'Message sent! I will get back to you soon.',
      error: 'An error occurred. Please try again.',
      placeholderName: 'John Doe',
      placeholderEmail: 'john@example.com',
      placeholderSubject: 'Project proposal',
      placeholderMsg: 'Describe your project or request...',
    },
  }[locale];

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(err => ({ ...err, [e.target.name]: null }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrors({});
    try {
      await portfolioApi.sendContact(form);
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      if (err?.errors) {
        setErrors(err.errors);
        setStatus(null);
      } else {
        setStatus('error');
      }
    }
  };

  return (
    <section id="contact" className="section">
      <BackButton />
      <div className="container">
        <div className="section-header">
          <div className="section-tag">{t.tag}</div>
          <h2 className="section-title">{t.title.split(' ').slice(0, -1).join(' ')} <span>{t.title.split(' ').at(-1)}</span></h2>
          <p className="section-desc">{t.desc}</p>
        </div>

        <div className="contact__grid">
          {/* Info col */}
          <div className="contact__info">
            {profile?.email && (
              <div className="contact__info-item">
                <div className="contact__info-icon"><i className="fas fa-envelope" /></div>
                <div>
                  <span className="contact__info-label">Email</span>
                  <a href={`mailto:${profile.email}`} className="contact__info-value">{profile.email}</a>
                </div>
              </div>
            )}
            {profile?.phone && (
              <div className="contact__info-item">
                <div className="contact__info-icon"><i className="fas fa-phone" /></div>
                <div>
                  <span className="contact__info-label">{locale === 'fr' ? 'Téléphone' : 'Phone'}</span>
                  <a href={`tel:${profile.phone}`} className="contact__info-value">{profile.phone}</a>
                </div>
              </div>
            )}
            {profile?.address && (
              <div className="contact__info-item">
                <div className="contact__info-icon"><i className="fas fa-map-marker-alt" /></div>
                <div>
                  <span className="contact__info-label">{locale === 'fr' ? 'Localisation' : 'Location'}</span>
                  <span className="contact__info-value">{profile.address}</span>
                </div>
              </div>
            )}

            {profile?.social_links && (
              <div className="contact__socials">
                {profile.social_links.github && (
                  <a href={profile.social_links.github} target="_blank" rel="noreferrer" className="social-btn" title="GitHub">
                    <i className="fab fa-github" />
                  </a>
                )}
                {profile.social_links.linkedin && (
                  <a href={profile.social_links.linkedin} target="_blank" rel="noreferrer" className="social-btn" title="LinkedIn">
                    <i className="fab fa-linkedin-in" />
                  </a>
                )}
                {profile.social_links.twitter && (
                  <a href={profile.social_links.twitter} target="_blank" rel="noreferrer" className="social-btn" title="Twitter">
                    <i className="fab fa-x-twitter" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Form */}
          <form className="contact__form card" onSubmit={handleSubmit}>
            <div className="contact__form-row">
              <div className="form-group">
                <label className="form-label">{t.name}</label>
                <input
                  className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t.placeholderName}
                  required
                />
                {errors.name && <span className="form-error">{errors.name[0]}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">{t.email}</label>
                <input
                  className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={t.placeholderEmail}
                  required
                />
                {errors.email && <span className="form-error">{errors.email[0]}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{t.subject}</label>
              <input
                className={`form-input ${errors.subject ? 'form-input--error' : ''}`}
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder={t.placeholderSubject}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t.message}</label>
              <textarea
                className={`form-textarea ${errors.message ? 'form-input--error' : ''}`}
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder={t.placeholderMsg}
                rows={5}
                required
              />
              {errors.message && <span className="form-error">{errors.message[0]}</span>}
            </div>

            {status === 'success' && (
              <div className="form-success"><i className="fas fa-check-circle" /> {t.success}</div>
            )}
            {status === 'error' && (
              <div className="form-error-msg"><i className="fas fa-times-circle" /> {t.error}</div>
            )}

            <button type="submit" className="btn btn-primary" disabled={status === 'sending'} style={{ width: '100%', justifyContent: 'center' }}>
              {status === 'sending' ? (
                <><div className="loader-ring" style={{ width: 16, height: 16, borderWidth: 2 }} /> {t.sending}</>
              ) : (
                <><i className="fas fa-paper-plane" /> {t.send}</>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
