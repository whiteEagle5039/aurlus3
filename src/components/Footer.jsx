import { useLang } from '../context/LangContext';
import './Footer.css';

export default function Footer() {
  const { locale } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__logo">
          <span className="navbar__logo-bracket">&lt;</span>
          Aurlus
          <span className="navbar__logo-bracket">/&gt;</span>
        </div>
        <p className="footer__copy">
          © {year} Aurlus. {locale === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}
        </p>
        <a href="#hero" className="footer__top">
          <i className="fas fa-chevron-up" />
        </a>
      </div>
    </footer>
  );
}
