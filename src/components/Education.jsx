import { useFetch } from '../hooks/useFetch';
import { portfolioApi } from '../services/api';
import { useLang } from '../context/LangContext';
import BackButton from './BackButton';
import './Education.css';

export default function Education() {
  const { locale } = useLang();
  const { data: eduData, loading: eduLoading } = useFetch(() => portfolioApi.getEducations(locale), [locale]);
  const { data: certData, loading: certLoading } = useFetch(() => portfolioApi.getCertificationsGrouped(locale), [locale]);

  const educations = eduData?.data || [];
  const certGroups = certData?.data || {};

  const t = {
    fr: {
      tag: 'Formations & Certifications',
      edu: 'Formations',
      cert: 'Certifications',
      professional: 'Professionnelles',
      training: 'Formations',
      current: 'En cours',
      verif: 'Vérifier',
    },
    en: {
      tag: 'Education & Certifications',
      edu: 'Education',
      cert: 'Certifications',
      professional: 'Professional',
      training: 'Training',
      current: 'Current',
      verif: 'Verify',
    },
  }[locale];

  return (
    <section id="education" className="section">
      <BackButton />
      <div className="container">
        <div className="section-header">
          <div className="section-tag">{t.tag}</div>
          <h2 className="section-title">{t.edu} & <span>{t.cert}</span></h2>
        </div>

        <div className="edu__grid">
          {/* Formations */}
          <div>
            <h3 className="edu__sub-title">
              <i className="fas fa-graduation-cap" /> {t.edu}
            </h3>
            {eduLoading ? (
              <div className="loader"><div className="loader-ring" /></div>
            ) : (
              <div className="timeline">
                {educations.map((edu) => (
                  <div key={edu.id} className="timeline-item">
                    <div className="timeline-dot" />
                    <div className="card edu-card">
                      <div className="edu-card__years">
                        {edu.start_year} — {edu.is_current ? t.current : edu.end_year}
                      </div>
                      <h4 className="edu-card__degree">{edu.degree}</h4>
                      <p className="edu-card__specialty">{edu.specialty}</p>
                      <p className="edu-card__institution">
                        <i className="fas fa-university" /> {edu.institution}
                      </p>
                      {edu.duration && (
                        <span className="badge">{edu.duration}</span>
                      )}
                      {edu.description && (
                        <p className="edu-card__desc">{edu.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Certifications */}
          <div>
            <h3 className="edu__sub-title">
              <i className="fas fa-certificate" /> {t.cert}
            </h3>
            {certLoading ? (
              <div className="loader"><div className="loader-ring" /></div>
            ) : (
              <div className="cert-groups">
                {Object.entries(certGroups).map(([type, certs]) => (
                  <div key={type} className="cert-group">
                    <h4 className="cert-group__label">
                      <span className="cert-group__dot" />
                      {type === 'professional' ? t.professional : t.training}
                      <span className="badge">{certs.length}</span>
                    </h4>
                    <div className="cert-list">
                      {certs.map(cert => (
                        <div key={cert.id} className="card cert-card">
                          <div className="cert-card__header">
                            <div>
                              <h5 className="cert-card__name">{cert.name}</h5>
                              <p className="cert-card__issuer">
                                <i className="fas fa-award" /> {cert.issuer}
                              </p>
                            </div>
                            {cert.credential_url && (
                              <a href={cert.credential_url} target="_blank" rel="noreferrer"
                                className="btn btn-outline btn--sm">
                                <i className="fas fa-external-link-alt" /> {t.verif}
                              </a>
                            )}
                          </div>
                          {cert.issue_date && (
                            <p className="cert-card__date">
                              <i className="fas fa-calendar" />
                              {cert.issue_date}
                              {cert.expiration_date && ` → ${cert.expiration_date}`}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
