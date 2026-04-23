import { useFetch } from '../hooks/useFetch';
import { portfolioApi } from '../services/api';
import { useLang } from '../context/LangContext';
import BackButton from './BackButton';
import './Experiences.css';

export default function Experiences() {
  const { locale } = useLang();
  const { data, loading } = useFetch(() => portfolioApi.getExperiences(locale), [locale]);
  const experiences = data?.data || [];

  const t = {
    fr: { tag: 'Parcours', title: 'Mes Expériences', current: 'En cours' },
    en: { tag: 'Career',   title: 'My Experience',   current: 'Current' },
  }[locale];

  return (
    <section id="experiences" className="section">
      <BackButton />
      <div className="container">
        <div className="section-header">
          <div className="section-tag">{t.tag}</div>
          <h2 className="section-title">
            {t.title.split(' ')[0]} <span>{t.title.split(' ').slice(1).join(' ')}</span>
          </h2>
        </div>

        {loading ? (
          <div className="loader"><div className="loader-ring" /></div>
        ) : (
          <div className="timeline">
            {experiences.map((exp, i) => (
              <div key={exp.id} className="timeline-item fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="timeline-dot" />
                <div className="card exp-card">
                  <div className="exp-card__header">
                    <div>
                      <h3 className="exp-card__title">{exp.title}</h3>
                      <p className="exp-card__company">
                        <i className="fas fa-building" />
                        {exp.company}
                        {exp.location && <span className="exp-card__location"><i className="fas fa-map-marker-alt" />{exp.location}</span>}
                      </p>
                    </div>
                    <div className="exp-card__meta">
                      <span className={`exp-badge ${exp.is_current ? 'exp-badge--current' : ''}`}>
                        {exp.is_current ? t.current : (exp.end_date || '')}
                      </span>
                      <span className="exp-duration">
                        <i className="fas fa-clock" />
                        {exp.duration}
                      </span>
                      <span className="exp-dates">{exp.start_date} → {exp.is_current ? '…' : exp.end_date}</span>
                    </div>
                  </div>

                  {exp.description && (
                    <p className="exp-card__desc">{exp.description}</p>
                  )}

                  {exp.skills?.length > 0 && (
                    <div className="tags">
                      {exp.skills.map(s => <span key={s} className="tag">{s}</span>)}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
