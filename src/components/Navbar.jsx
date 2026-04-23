import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import { useFetch } from '../hooks/useFetch';
import { portfolioApi } from '../services/api';
import './Navbar.css';

const LINKS = [
  { href: '#hero', fr: 'Accueil', en: 'Home' },
  { href: '#about', fr: 'A propos', en: 'About' },
  { href: '#experiences', fr: 'Experiences', en: 'Experience' },
  { href: '#skills', fr: 'Competences', en: 'Skills' },
  { href: '#projects', fr: 'Projets', en: 'Projects' },
  { href: '#contact', fr: 'Contact', en: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { isAdmin, logout } = useAuth();
  const { locale, toggle } = useLang();
  const location = useLocation();
  const { data } = useFetch(() => portfolioApi.getProfile(locale), [locale]);
  const profile = data?.data;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isHome = location.pathname === '/';
  const fullName = profile?.full_name || 'Aurlus';
  const jobTitle = profile?.job_title || (locale === 'fr' ? 'Consultant technologique' : 'Technology Consultant');

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container">
        <div className="navbar__panel">
          <div className="navbar__inner">
            <div className="navbar__brand">
              <Link to="/" className="navbar__logo">
                {fullName}
              </Link>
              <p className="navbar__subtitle">{jobTitle}</p>
            </div>

            <div className="navbar__actions">
              <button className="lang-toggle" onClick={toggle} aria-label="Toggle language">
                <span className={locale === 'fr' ? 'lang-active' : ''}>FR</span>
                <span className="lang-sep">|</span>
                <span className={locale === 'en' ? 'lang-active' : ''}>EN</span>
              </button>

              {isAdmin ? (
                <>
                  <Link to="/admin" className="btn btn-outline btn--sm">
                    <i className="fas fa-cog" /> Admin
                  </Link>
                  <button className="btn btn-primary btn--sm" onClick={logout}>
                    <i className="fas fa-sign-out-alt" />
                  </button>
                </>
              ) : (
                <Link to="/login" className="btn btn-outline btn--sm">
                  <i className="fas fa-lock" /> Admin
                </Link>
              )}

              <button
                className={`hamburger ${open ? 'hamburger--open' : ''}`}
                onClick={() => setOpen(o => !o)}
                aria-label="Menu"
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>

          {isHome && (
            <ul className="navbar__links">
              {LINKS.map((link, index) => (
                <li key={link.href} className="navbar__links-item">
                  <a href={link.href} className={`navbar__link ${index === 0 ? 'navbar__link--active' : ''}`}>
                    {locale === 'fr' ? link.fr : link.en}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {isHome && (
        <div className={`mobile-menu ${open ? 'mobile-menu--open' : ''}`}>
          {LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-menu__link"
              onClick={() => setOpen(false)}
            >
              {locale === 'fr' ? link.fr : link.en}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
