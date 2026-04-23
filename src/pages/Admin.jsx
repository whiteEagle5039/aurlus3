import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFetch } from '../hooks/useFetch';
import { adminApi } from '../services/api';
import './Admin.css';

const SECTIONS = ['overview', 'experiences', 'educations', 'skills', 'projects', 'certifications', 'languages', 'contacts'];

export default function AdminPage() {
  const { isAdmin, logout } = useAuth();
  const [section, setSection] = useState('overview');

  if (!isAdmin) return <Navigate to="/login" replace />;

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <span style={{ color: 'var(--accent)' }}>&lt;</span>Admin<span style={{ color: 'var(--accent)' }}>/&gt;</span>
        </div>
        <nav className="admin-nav">
          {SECTIONS.map(s => (
            <button
              key={s}
              className={`admin-nav__item ${section === s ? 'active' : ''}`}
              onClick={() => setSection(s)}
            >
              <i className={`fas fa-${ICONS[s]}`} />
              <span>{LABELS_FR[s]}</span>
            </button>
          ))}
        </nav>
        <div className="admin-sidebar__footer">
          <Link to="/" className="admin-nav__item">
            <i className="fas fa-eye" /> <span>Voir le portfolio</span>
          </Link>
          <button className="admin-nav__item admin-nav__item--danger" onClick={logout}>
            <i className="fas fa-sign-out-alt" /> <span>Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="admin-main">
        {section === 'overview' && <AdminOverview />}
        {section === 'experiences' && <AdminList title="Expériences" fetchFn={adminApi.getExperiences} fields={['title_fr', 'company', 'location', 'is_current']} />}
        {section === 'educations' && <AdminList title="Formations" fetchFn={adminApi.getEducations} fields={['degree_fr', 'institution', 'start_year', 'end_year']} />}
        {section === 'skills' && <AdminList title="Compétences" fetchFn={adminApi.getSkills} fields={['name_fr', 'category_fr', 'level', 'is_featured']} />}
        {section === 'projects' && <AdminList title="Projets" fetchFn={adminApi.getProjects} fields={['title', 'status', 'is_featured']} />}
        {section === 'certifications' && <AdminList title="Certifications" fetchFn={adminApi.getCertifications} fields={['name', 'issuer', 'type', 'issue_date']} />}
        {section === 'languages' && <AdminList title="Langues" fetchFn={adminApi.getLanguages} fields={['name_fr', 'level', 'is_native']} />}
        {section === 'contacts' && <AdminContacts />}
      </main>
    </div>
  );
}

const ICONS = {
  overview: 'chart-bar',
  experiences: 'briefcase',
  educations: 'graduation-cap',
  skills: 'code',
  projects: 'folder',
  certifications: 'certificate',
  languages: 'globe',
  contacts: 'envelope',
};

const LABELS_FR = {
  overview: 'Vue d\'ensemble',
  experiences: 'Expériences',
  educations: 'Formations',
  skills: 'Compétences',
  projects: 'Projets',
  certifications: 'Certifications',
  languages: 'Langues',
  contacts: 'Messages',
};

// ── Overview ──
function AdminOverview() {
  const { data } = useFetch(() => adminApi.getProfileStats(), []);
  const stats = data?.data;

  const STAT_CARDS = [
    { key: 'total_experiences', label: 'Expériences', icon: 'briefcase', color: '#6c63ff' },
    { key: 'total_educations', label: 'Formations', icon: 'graduation-cap', color: '#06b6d4' },
    { key: 'total_certifications', label: 'Certifications', icon: 'certificate', color: '#10b981' },
    { key: 'total_skills', label: 'Compétences', icon: 'code', color: '#f59e0b' },
    { key: 'total_projects', label: 'Projets', icon: 'folder', color: '#ec4899' },
    { key: 'total_languages', label: 'Langues', icon: 'globe', color: '#8b5cf6' },
    { key: 'unread_messages', label: 'Msgs non lus', icon: 'envelope', color: '#ef4444' },
    { key: 'total_messages', label: 'Total messages', icon: 'comments', color: '#64748b' },
  ];

  return (
    <div>
      <h1 className="admin-page-title">Vue d'ensemble</h1>
      {!stats ? (
        <div className="loader"><div className="loader-ring" /></div>
      ) : (
        <div className="admin-stats-grid">
          {STAT_CARDS.map(c => (
            <div key={c.key} className="admin-stat-card card">
              <div className="admin-stat-icon" style={{ background: `${c.color}20`, color: c.color }}>
                <i className={`fas fa-${c.icon}`} />
              </div>
              <div>
                <div className="admin-stat-value">{stats[c.key] ?? 0}</div>
                <div className="admin-stat-label">{c.label}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Generic list view ──
function AdminList({ title, fetchFn, fields }) {
  const { data, loading, refetch } = useFetch(fetchFn, []);
  const items = data?.data || [];

  const formatValue = (v) => {
    if (typeof v === 'boolean') return v ? '✅' : '❌';
    if (v === null || v === undefined) return '—';
    return String(v);
  };

  const fieldLabel = (f) => f.replace(/_fr|_en/g, '').replace(/_/g, ' ');

  return (
    <div>
      <div className="admin-list-header">
        <h1 className="admin-page-title">{title}</h1>
        <button className="btn btn-primary btn--sm" onClick={refetch}>
          <i className="fas fa-sync" /> Actualiser
        </button>
      </div>

      {loading ? (
        <div className="loader"><div className="loader-ring" /></div>
      ) : (
        <div className="admin-table-wrap card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>#</th>
                {fields.map(f => <th key={f}>{fieldLabel(f)}</th>)}
                <th>Actif</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr><td colSpan={fields.length + 2} className="admin-table-empty">Aucun élément</td></tr>
              ) : (
                items.map((item, i) => (
                  <tr key={item.id}>
                    <td className="admin-table-id">{i + 1}</td>
                    {fields.map(f => (
                      <td key={f}>{formatValue(item[f])}</td>
                    ))}
                    <td>{item.is_active !== undefined ? (item.is_active ? '✅' : '❌') : '—'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <p className="admin-note">
        <i className="fas fa-info-circle" /> Pour créer ou modifier des éléments, utilisez directement l'API REST backend (voir documentation).
      </p>
    </div>
  );
}

// ── Contacts ──
function AdminContacts() {
  const { data, loading, refetch } = useFetch(() => adminApi.getContacts(), []);
  const contacts = data?.data || [];

  const markRead = async (id) => {
    await adminApi.markContactRead(id);
    refetch();
  };

  return (
    <div>
      <div className="admin-list-header">
        <h1 className="admin-page-title">Messages de contact</h1>
        <button className="btn btn-outline btn--sm" onClick={refetch}>
          <i className="fas fa-sync" /> Actualiser
        </button>
      </div>

      {loading ? (
        <div className="loader"><div className="loader-ring" /></div>
      ) : (
        <div className="contact-list">
          {contacts.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px' }}>
              Aucun message reçu
            </div>
          ) : contacts.map(c => (
            <div key={c.id} className={`card contact-msg ${!c.is_read ? 'contact-msg--unread' : ''}`}>
              <div className="contact-msg__header">
                <div>
                  <strong className="contact-msg__name">{c.name}</strong>
                  <span className="contact-msg__email">{c.email}</span>
                </div>
                <div className="contact-msg__meta">
                  <span className="contact-msg__date">{new Date(c.created_at).toLocaleDateString('fr-FR')}</span>
                  {!c.is_read && (
                    <button className="btn btn-primary btn--sm" onClick={() => markRead(c.id)}>
                      <i className="fas fa-check" /> Marquer lu
                    </button>
                  )}
                </div>
              </div>
              <p className="contact-msg__subject"><strong>Sujet :</strong> {c.subject}</p>
              <p className="contact-msg__body">{c.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
