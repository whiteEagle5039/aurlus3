import { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { portfolioApi } from '../services/api';
import { useLang } from '../context/LangContext';
import BackButton from './BackButton';
import './Projects.css';

const STATUS_COLORS = {
  completed: { bg: 'rgba(16,185,129,0.1)', text: '#10b981', border: 'rgba(16,185,129,0.3)' },
  in_progress: { bg: 'rgba(245,158,11,0.1)', text: '#f59e0b', border: 'rgba(245,158,11,0.3)' },
  planned: { bg: 'rgba(107,114,128,0.1)', text: '#6b7280', border: 'rgba(107,114,128,0.3)' },
};

export default function Projects() {
  const { locale } = useLang();
  const { data, loading } = useFetch(() => portfolioApi.getProjects(), []);
  const projects = data?.data || [];
  const [filter, setFilter] = useState('all');

  const t = {
    fr: {
      tag: 'Portfolio', title: 'Mes Projets', all: 'Tous',
      featured: 'En vedette', demo: 'Démo', code: 'Code',
      completed: 'Terminé', in_progress: 'En cours', planned: 'Planifié',
    },
    en: {
      tag: 'Portfolio', title: 'My Projects', all: 'All',
      featured: 'Featured', demo: 'Demo', code: 'Code',
      completed: 'Completed', in_progress: 'In progress', planned: 'Planned',
    },
  }[locale];

  const statusLabel = (s) => ({
    completed: t.completed,
    in_progress: t.in_progress,
    planned: t.planned,
  }[s] || s);

  const filtered = filter === 'all'
    ? projects
    : filter === 'featured'
      ? projects.filter(p => p.is_featured)
      : projects.filter(p => p.status === filter);

  return (
    <section id="projects" className="section">
      <BackButton />
      <div className="container">
        <div className="section-header">
          <div className="section-tag">{t.tag}</div>
          <h2 className="section-title">Mes <span>Projets</span></h2>
        </div>

        {/* Filters */}
        <div className="projects__filters">
          {['all', 'featured', 'completed', 'in_progress'].map(f => (
            <button
              key={f}
              className={`skills__filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? t.all : f === 'featured' ? t.featured : statusLabel(f)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loader"><div className="loader-ring" /></div>
        ) : (
          <div className="grid-2">
            {filtered.map((project, i) => {
              const sc = STATUS_COLORS[project.status] || STATUS_COLORS.planned;
              return (
                <div key={project.id} className={`card project-card ${project.is_featured ? 'project-card--featured' : ''}`}
                  style={{ animationDelay: `${i * 0.1}s` }}>

                  {/* Image */}
                  {project.image && (
                    <div className="project-img">
                      <img src={project.image} alt={project.title} />
                      <div className="project-img__overlay" />
                    </div>
                  )}

                  <div className="project-body">
                    <div className="project-header">
                      <h3 className="project-title">{project.title}</h3>
                      <span className="project-status" style={{ background: sc.bg, color: sc.text, borderColor: sc.border }}>
                        {statusLabel(project.status)}
                      </span>
                    </div>

                    {project.description && (
                      <p className="project-desc">{project.description}</p>
                    )}

                    {project.duration && (
                      <p className="project-duration">
                        <i className="fas fa-clock" /> {project.duration}
                        {project.start_date && <span> · {project.start_date}</span>}
                      </p>
                    )}

                    {project.technologies?.length > 0 && (
                      <div className="tags">
                        {project.technologies.map(t => <span key={t} className="tag">{t}</span>)}
                      </div>
                    )}

                    <div className="project-actions">
                      {project.demo_url && (
                        <a href={project.demo_url} target="_blank" rel="noreferrer" className="btn btn-primary btn--sm">
                          <i className="fas fa-external-link-alt" /> {t.demo}
                        </a>
                      )}
                      {project.github_url && (
                        <a href={project.github_url} target="_blank" rel="noreferrer" className="btn btn-outline btn--sm">
                          <i className="fab fa-github" /> {t.code}
                        </a>
                      )}
                    </div>
                  </div>

                  {project.is_featured && (
                    <div className="project-featured-ribbon">
                      <i className="fas fa-star" /> {t.featured}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
