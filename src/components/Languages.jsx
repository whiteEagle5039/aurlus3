import { useFetch } from '../hooks/useFetch';
import { portfolioApi } from '../services/api';
import { useLang } from '../context/LangContext';
import BackButton from './BackButton';
import './Languages.css';

export default function Languages() {
  const { locale } = useLang();
  const { data, loading } = useFetch(() => portfolioApi.getLanguages(locale), [locale]);
  const languages = data?.data || [];

  const t = {
    fr: { tag: 'Langues', title: 'Langues parlées', native: 'Natif' },
    en: { tag: 'Languages', title: 'Languages spoken', native: 'Native' },
  }[locale];

  return (
    <section id="languages" className="section section--alt">
      <BackButton />
      <div className="container">
        <div className="section-header">
          <div className="section-tag">{t.tag}</div>
          <h2 className="section-title">
            <span>{t.title.split(' ')[0]}</span> {t.title.split(' ').slice(1).join(' ')}
          </h2>
        </div>

        {loading ? (
          <div className="loader"><div className="loader-ring" /></div>
        ) : (
          <div className="lang-grid">
            {languages.map((lang, i) => (
              <div key={lang.id} className="card lang-card fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="lang-card__header">
                  <span className="lang-flag">{lang.flag}</span>
                  <div className="lang-info">
                    <h4 className="lang-name">{lang.name}</h4>
                    <span className="lang-level-text" style={{ color: lang.level_color }}>
                      {lang.level_text}
                    </span>
                  </div>
                  {lang.is_native && (
                    <span className="lang-native-badge">{t.native}</span>
                  )}
                </div>

                <div className="skill-bar" style={{ marginTop: '16px' }}>
                  <div
                    className="skill-bar-fill"
                    style={{
                      width: `${(lang.level / 5) * 100}%`,
                      background: `linear-gradient(90deg, ${lang.level_bar_color || 'var(--accent)'}, var(--accent-secondary))`,
                    }}
                  />
                </div>

                <div className="lang-footer">
                  <span className="lang-formatted">{lang.formatted_level}</span>
                  {lang.certification && lang.certification !== 'N/A' && (
                    <span className="badge">{lang.certification}</span>
                  )}
                </div>

                {lang.description && (
                  <p className="lang-desc">{lang.description}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
