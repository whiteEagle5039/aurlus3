import { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { portfolioApi } from '../services/api';
import { useLang } from '../context/LangContext';
import BackButton from './BackButton';
import './Skills.css';

export default function Skills() {
  const { locale } = useLang();
  const { data, loading } = useFetch(() => portfolioApi.getSkills(locale), [locale]);
  const { data: catData } = useFetch(() => portfolioApi.getSkillsCategories(locale), [locale]);

  const skills = data?.data || [];
  const categories = catData?.data || [];
  const [activeCategory, setActiveCategory] = useState('all');

  const t = {
    fr: { tag: 'Expertise', title: 'Mes Compétences', all: 'Toutes' },
    en: { tag: 'Expertise', title: 'My Skills',       all: 'All' },
  }[locale];

  const filtered = activeCategory === 'all'
    ? skills
    : skills.filter(s => s.category === activeCategory);

  const levelLabel = (n) => {
    if (n >= 5) return locale === 'fr' ? 'Expert' : 'Expert';
    if (n >= 4) return locale === 'fr' ? 'Avancé' : 'Advanced';
    if (n >= 3) return locale === 'fr' ? 'Intermédiaire' : 'Intermediate';
    return locale === 'fr' ? 'Débutant' : 'Beginner';
  };

  return (
    <section id="skills" className="section">
      <BackButton />
      <div className="container">
        <div className="section-header">
          <div className="section-tag">{t.tag}</div>
          <h2 className="section-title">
            Mes <span>Compétences</span>
          </h2>
        </div>

        {/* Category filters */}
        <div className="skills__filters">
          <button
            className={`skills__filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            {t.all}
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`skills__filter-btn ${activeCategory === cat.name ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.name)}
            >
              {cat.name}
              <span className="skills__filter-count">{cat.count}</span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loader"><div className="loader-ring" /></div>
        ) : (
          <div className="grid-3">
            {filtered.map((skill, i) => (
              <div
                key={skill.id}
                className={`card skill-card ${skill.is_featured ? 'skill-card--featured' : ''}`}
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                {skill.is_featured && (
                  <span className="skill-featured-badge">
                    <i className="fas fa-star" />
                  </span>
                )}

                <div className="skill-card__header">
                  {skill.icon && (
                    <div className="skill-icon" style={{ color: skill.color || 'var(--accent)' }}>
                      <i className={`devicon-${skill.icon}-plain`} />
                    </div>
                  )}
                  <div>
                    <h4 className="skill-name">{skill.name}</h4>
                    <span className="skill-category">{skill.category}</span>
                  </div>
                  <span className="skill-level-label" style={{ color: skill.level_color }}>
                    {skill.level_text || levelLabel(skill.level)}
                  </span>
                </div>

                <div className="skill-bar">
                  <div
                    className="skill-bar-fill"
                    style={{
                      width: `${(skill.level / 5) * 100}%`,
                      background: `linear-gradient(90deg, ${skill.level_bar_color || 'var(--accent)'}, var(--accent-secondary))`,
                    }}
                  />
                </div>

                <div className="skill-footer">
                  <span className="skill-pct">{skill.formatted_level || `${skill.level}/5`}</span>
                  {skill.tags?.length > 0 && (
                    <div className="skill-tags">
                      {skill.tags.slice(0, 3).map(t => (
                        <span key={t} className="tag">{t}</span>
                      ))}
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
