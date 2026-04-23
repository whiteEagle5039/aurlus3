import { useEffect, useRef } from 'react';
import { useFetch } from '../hooks/useFetch';
import { portfolioApi } from '../services/api';
import { useLang } from '../context/LangContext';
import { useNavigation } from '../context/NavigationContext';
import './Hero.css';

export default function Hero() {
  const { locale } = useLang();
  const { currentView, navigateTo } = useNavigation();
  const { data } = useFetch(() => portfolioApi.getProfile(locale), [locale]);
  const profile = data?.data;
  const cursorRef = useRef(null);

  useEffect(() => {
    const move = e => {
      if (!cursorRef.current) return;
      cursorRef.current.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`;
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  const typedTitle = profile?.job_title || (locale === 'fr' ? 'Developpeur Full Stack' : 'Full Stack Developer');
  const fullName = profile?.full_name || 'Aurlus';
  const intro = locale === 'fr' ? 'Bonjour,' : 'Hello,';
  const summary = profile?.bio || profile?.tagline || (
    locale === 'fr'
      ? 'Je construis des experiences numeriques claires, memorables et elegantes, avec une attention particuliere a la presentation.'
      : 'I build clear, memorable, elegant digital experiences with special attention to presentation.'
  );

  const quickLinks = [
    { view: 'about', label: locale === 'fr' ? 'Profil' : 'Profile', tone: 'lavender' },
    { view: 'experiences', label: locale === 'fr' ? 'Parcours' : 'Journey', tone: 'ink' },
    { view: 'projects', label: locale === 'fr' ? 'Projets' : 'Projects', tone: 'violet' },
    { view: 'contact', label: locale === 'fr' ? 'Contact' : 'Contact', tone: 'sky' },
    { view: 'skills', label: locale === 'fr' ? 'Competences' : 'Skills', tone: 'gold' },
  ];

  return (
    <section id="hero" className="hero">
      <div ref={cursorRef} className="cursor-glow" />

      <div className="container hero__inner">
        <div className="hero__portrait fade-up" style={{ animationDelay: '0.1s' }}>
          <div className="hero__portrait-shell">
            <div className="hero__avatar-wrap">
              <div className="hero__avatar-ring" />
              <div className="hero__avatar-ring hero__avatar-ring--2" />
              {profile?.profile_photo ? (
                <img
                  src={profile.profile_photo}
                  alt={fullName}
                  className="hero__avatar"
                />
              ) : (
                <div className="hero__avatar hero__avatar--placeholder">
                  <i className="fas fa-user" />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="hero__content fade-up">
          <p className="hero__eyebrow">{typedTitle}</p>

          <h1 className="hero__name">
            <span className="hero__name-lead">{intro}</span>
            <span className="hero__name-subtitle">{locale === 'fr' ? ' un peu sur moi :' : ' a bit about me:'}</span>
          </h1>

          <div className="hero__pills">
            {quickLinks.map(link => (
              <button
                key={link.view}
                onClick={() => navigateTo(link.view)}
                className={`hero__pill hero__pill--${link.tone} ${currentView === link.view ? 'is-active' : ''}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="hero__copy">
            <p className="hero__tagline">{summary}</p>

            <p className="hero__meta">
              <strong>{fullName}</strong>
              <span>{typedTitle}</span>
            </p>
          </div>

          {profile?.social_links && (
            <div className="hero__socials">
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
              {profile.social_links.website && (
                <a href={profile.social_links.website} target="_blank" rel="noreferrer" className="social-btn" title="Website">
                  <i className="fas fa-globe" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      <button onClick={() => navigateTo('about')} className="hero__scroll" style={{ border: 'none', background: 'none', cursor: 'pointer' }}>
        <div className="hero__scroll-icon" />
        <span>{locale === 'fr' ? 'Decouvrir' : 'Explore'}</span>
      </button>
    </section>
  );
}
