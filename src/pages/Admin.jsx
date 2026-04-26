import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFetch } from '../hooks/useFetch';
import { adminApi, authApi } from '../services/api';
import './Admin.css';

const SECTIONS = ['overview', 'about', 'experiences', 'educations', 'skills', 'projects', 'certifications', 'languages', 'privacy', 'contacts'];

const ICONS = {
  overview: 'chart-bar',
  about: 'info-circle',
  experiences: 'briefcase',
  educations: 'graduation-cap',
  skills: 'code',
  projects: 'folder',
  certifications: 'certificate',
  languages: 'globe',
  privacy: 'key',
  contacts: 'envelope',
};

const LABELS_FR = {
  overview: 'Vue d\'ensemble',
  about: 'À propos',
  experiences: 'Expériences',
  educations: 'Formations',
  skills: 'Compétences',
  projects: 'Projets',
  certifications: 'Certifications',
  languages: 'Langues',
  privacy: 'Confidentialité',
  contacts: 'Messages',
};

const RESOURCE_CONFIGS = {
  experiences: {
    title: 'Expériences',
    fetchFn: adminApi.getExperiences,
    createFn: adminApi.createExperience,
    updateFn: adminApi.updateExperience,
    deleteFn: adminApi.deleteExperience,
    toggleFn: adminApi.toggleExperience,
    emptyLabel: 'Aucune expérience enregistrée',
    columns: [
      {
        label: 'Poste',
        render: (item) => (
          <div className="admin-cell-stack">
            <strong>{item.title_fr || '—'}</strong>
            <span>{item.title_en || '—'}</span>
          </div>
        ),
      },
      {
        label: 'Entreprise',
        render: (item) => (
          <div className="admin-cell-stack">
            <strong>{item.company || '—'}</strong>
            <span>{item.location || '—'}</span>
          </div>
        ),
      },
      {
        label: 'Période',
        render: (item) => (
          <div className="admin-cell-stack">
            <strong>{formatPeriod(item.start_date, item.is_current ? null : item.end_date, item.is_current)}</strong>
            <span>{item.is_current ? 'En cours' : (item.duration_fr || item.duration || '—')}</span>
          </div>
        ),
      },
      {
        label: 'Compétences',
        render: (item) => renderInlineTags(item.skills),
      },
    ],
    form: [
      { key: 'title_fr', label: 'Titre (FR)', type: 'text', required: true, tab: 'fr' },
      { key: 'description_fr', label: 'Description (FR)', type: 'textarea', tab: 'fr', rows: 4 },
      { key: 'title_en', label: 'Titre (EN)', type: 'text', required: true, tab: 'en' },
      { key: 'description_en', label: 'Description (EN)', type: 'textarea', tab: 'en', rows: 4 },
      { key: 'company', label: 'Entreprise', type: 'text', required: true, tab: 'general' },
      { key: 'location', label: 'Lieu', type: 'text', tab: 'general' },
      { key: 'start_date', label: 'Date de début', type: 'date', required: true, tab: 'general' },
      { key: 'end_date', label: 'Date de fin', type: 'date', tab: 'general' },
      { key: 'skills', label: 'Compétences (séparées par des virgules)', type: 'tags', tab: 'general' },
      { key: 'sort_order', label: 'Ordre', type: 'number', tab: 'general', min: 0 },
      { key: 'is_current', label: 'Poste en cours', type: 'checkbox', tab: 'general' },
      { key: 'is_active', label: 'Visible sur le portfolio', type: 'checkbox', tab: 'general' },
    ],
    defaults: { skills: [], sort_order: 1, is_current: false, is_active: true },
    preparePayload: (payload) => ({
      ...payload,
      end_date: payload.is_current ? null : payload.end_date || null,
      skills: normalizeArray(payload.skills),
    }),
  },
  educations: {
    title: 'Formations',
    fetchFn: adminApi.getEducations,
    createFn: adminApi.createEducation,
    updateFn: adminApi.updateEducation,
    deleteFn: adminApi.deleteEducation,
    toggleFn: adminApi.toggleEducation,
    emptyLabel: 'Aucune formation enregistrée',
    columns: [
      {
        label: 'Diplôme',
        render: (item) => (
          <div className="admin-cell-stack">
            <strong>{item.degree_fr || '—'}</strong>
            <span>{item.specialty_fr || item.specialty_en || '—'}</span>
          </div>
        ),
      },
      {
        label: 'Institution',
        render: (item) => item.institution || '—',
      },
      {
        label: 'Période',
        render: (item) => (
          <div className="admin-cell-stack">
            <strong>{formatYearPeriod(item.start_year, item.is_current ? null : item.end_year, item.is_current)}</strong>
            <span>{item.is_current ? 'En cours' : (item.duration || '—')}</span>
          </div>
        ),
      },
    ],
    form: [
      { key: 'degree_fr', label: 'Diplôme (FR)', type: 'text', required: true, tab: 'fr' },
      { key: 'specialty_fr', label: 'Spécialité (FR)', type: 'text', tab: 'fr' },
      { key: 'description_fr', label: 'Description (FR)', type: 'textarea', tab: 'fr', rows: 4 },
      { key: 'degree_en', label: 'Diplôme (EN)', type: 'text', required: true, tab: 'en' },
      { key: 'specialty_en', label: 'Spécialité (EN)', type: 'text', tab: 'en' },
      { key: 'description_en', label: 'Description (EN)', type: 'textarea', tab: 'en', rows: 4 },
      { key: 'institution', label: 'Institution', type: 'text', required: true, tab: 'general' },
      { key: 'start_year', label: 'Année de début', type: 'number', required: true, tab: 'general', min: 1900 },
      { key: 'end_year', label: 'Année de fin', type: 'number', tab: 'general', min: 1900 },
      { key: 'sort_order', label: 'Ordre', type: 'number', tab: 'general', min: 0 },
      { key: 'is_current', label: 'Formation en cours', type: 'checkbox', tab: 'general' },
      { key: 'is_active', label: 'Visible sur le portfolio', type: 'checkbox', tab: 'general' },
    ],
    defaults: { sort_order: 1, is_current: false, is_active: true },
    preparePayload: (payload) => ({
      ...payload,
      end_year: payload.is_current ? null : payload.end_year || null,
    }),
  },
  skills: {
    title: 'Compétences',
    fetchFn: adminApi.getSkills,
    createFn: adminApi.createSkill,
    updateFn: adminApi.updateSkill,
    deleteFn: adminApi.deleteSkill,
    toggleFn: adminApi.toggleSkill,
    toggleFeaturedFn: adminApi.toggleFeaturedSkill,
    emptyLabel: 'Aucune compétence enregistrée',
    columns: [
      {
        label: 'Compétence',
        render: (item) => (
          <div className="admin-cell-stack">
            <strong>{item.name_fr || '—'}</strong>
            <span>{item.name_en || '—'}</span>
          </div>
        ),
      },
      {
        label: 'Catégorie',
        render: (item) => (
          <div className="admin-cell-stack">
            <strong>{item.category_fr || '—'}</strong>
            <span>{item.category_en || '—'}</span>
          </div>
        ),
      },
      {
        label: 'Niveau',
        render: (item) => (
          <div className="admin-cell-stack">
            <strong>{item.formatted_level || `${item.level || '—'}/5`}</strong>
            <span>{item.level_text || '—'}</span>
          </div>
        ),
      },
      {
        label: 'Tags',
        render: (item) => renderInlineTags(item.tags),
      },
    ],
    form: [
      { key: 'name_fr', label: 'Nom (FR)', type: 'text', required: true, tab: 'fr' },
      { key: 'category_fr', label: 'Catégorie (FR)', type: 'text', required: true, tab: 'fr' },
      { key: 'description_fr', label: 'Description (FR)', type: 'textarea', tab: 'fr', rows: 4 },
      { key: 'name_en', label: 'Nom (EN)', type: 'text', required: true, tab: 'en' },
      { key: 'category_en', label: 'Catégorie (EN)', type: 'text', required: true, tab: 'en' },
      { key: 'description_en', label: 'Description (EN)', type: 'textarea', tab: 'en', rows: 4 },
      { key: 'level', label: 'Niveau', type: 'select', required: true, tab: 'general', options: levelOptions() },
      { key: 'icon', label: 'Icône Devicon', type: 'text', tab: 'general', placeholder: 'laravel' },
      { key: 'color', label: 'Couleur', type: 'text', tab: 'general', placeholder: '#FF2D20' },
      { key: 'tags', label: 'Tags (séparés par des virgules)', type: 'tags', tab: 'general' },
      { key: 'sort_order', label: 'Ordre', type: 'number', tab: 'general', min: 0 },
      { key: 'is_featured', label: 'Mettre en avant', type: 'checkbox', tab: 'general' },
      { key: 'is_active', label: 'Visible sur le portfolio', type: 'checkbox', tab: 'general' },
    ],
    defaults: { level: 3, tags: [], sort_order: 1, is_featured: false, is_active: true },
    preparePayload: (payload) => ({
      ...payload,
      level: payload.level ? Number(payload.level) : null,
      tags: normalizeArray(payload.tags),
    }),
  },
  projects: {
    title: 'Projets',
    fetchFn: adminApi.getProjects,
    createFn: adminApi.createProject,
    updateFn: adminApi.updateProject,
    deleteFn: adminApi.deleteProject,
    toggleFn: adminApi.toggleProject,
    toggleFeaturedFn: adminApi.toggleFeaturedProject,
    emptyLabel: 'Aucun projet enregistré',
    columns: [
      {
        label: 'Projet',
        render: (item) => (
          <div className="admin-cell-stack">
            <strong>{item.title || item.title_fr || '—'}</strong>
            <span>{item.status || '—'}</span>
          </div>
        ),
      },
      {
        label: 'Technologies',
        render: (item) => renderInlineTags(item.technologies),
      },
      {
        label: 'Liens',
        render: (item) => (
          <div className="admin-links-inline">
            {item.demo_url && <a href={item.demo_url} target="_blank" rel="noreferrer">Démo</a>}
            {item.github_url && <a href={item.github_url} target="_blank" rel="noreferrer">Code</a>}
            {!item.demo_url && !item.github_url && '—'}
          </div>
        ),
      },
      {
        label: 'Période',
        render: (item) => formatPeriod(item.start_date, item.end_date),
      },
    ],
    form: [
      { key: 'title', label: 'Titre', type: 'text', required: true, tab: 'general' },
      { key: 'description', label: 'Description', type: 'textarea', required: true, tab: 'general', rows: 5 },
      { key: 'status', label: 'Statut', type: 'select', required: true, tab: 'general', options: projectStatusOptions() },
      { key: 'technologies', label: 'Technologies (séparées par des virgules)', type: 'tags', tab: 'general' },
      { key: 'demo_url', label: 'URL démo', type: 'url', tab: 'general' },
      { key: 'github_url', label: 'URL GitHub', type: 'url', tab: 'general' },
      { key: 'image', label: 'Image', type: 'text', tab: 'general' },
      { key: 'start_date', label: 'Date de début', type: 'date', tab: 'general' },
      { key: 'end_date', label: 'Date de fin', type: 'date', tab: 'general' },
      { key: 'order', label: 'Ordre', type: 'number', tab: 'general', min: 0 },
      { key: 'is_featured', label: 'Mettre en avant', type: 'checkbox', tab: 'general' },
      { key: 'is_active', label: 'Visible sur le portfolio', type: 'checkbox', tab: 'general' },
    ],
    defaults: { technologies: [], status: 'completed', order: 1, is_featured: false, is_active: true },
    preparePayload: (payload) => ({
      ...payload,
      technologies: normalizeArray(payload.technologies),
      order: payload.order ? Number(payload.order) : 1,
    }),
  },
  certifications: {
    title: 'Certifications',
    fetchFn: adminApi.getCertifications,
    createFn: adminApi.createCertification,
    updateFn: adminApi.updateCertification,
    deleteFn: adminApi.deleteCertification,
    toggleFn: adminApi.toggleCertification,
    emptyLabel: 'Aucune certification enregistrée',
    initialFilters: { type: '', active_only: false, valid_only: false },
    filterFields: [
      { key: 'type', label: 'Type', type: 'select', options: certificationTypeOptions(true) },
      { key: 'active_only', label: 'Actifs seulement', type: 'checkbox' },
      { key: 'valid_only', label: 'Valides seulement', type: 'checkbox' },
    ],
    getFetchParams: (filters) => {
      const params = {};
      if (filters?.type) params.type = filters.type;
      if (filters?.active_only) params.active_only = true;
      if (filters?.valid_only) params.valid_only = true;
      return params;
    },
    columns: [
      {
        label: 'Nom',
        render: (item) => (
          <div className="admin-cell-stack">
            <strong>{item.name_fr || '—'}</strong>
            <span>{item.name_en || '—'}</span>
          </div>
        ),
      },
      {
        label: 'Organisation',
        render: (item) => item.issuing_organization || '—',
      },
      {
        label: 'Type',
        render: (item) => (
          <span className={`admin-chip admin-chip--${item.type === 'training' ? 'violet' : 'blue'}`}>
            {item.type === 'training' ? 'Training' : 'Professional'}
          </span>
        ),
      },
      {
        label: 'Validité',
        render: (item) => (
          <div className="admin-cell-stack">
            <strong>{formatDateValue(item.obtained_date)}</strong>
            <span>{item.never_expires ? 'N’expire jamais' : formatDateValue(item.expiry_date)}</span>
          </div>
        ),
      },
      {
        label: 'Référence',
        render: (item) => (
          <div className="admin-cell-stack">
            <strong>{item.certificate_id || '—'}</strong>
            <span>{item.certificate_url || '—'}</span>
          </div>
        ),
      },
    ],
    form: [
      { key: 'name_fr', label: 'Nom (FR)', type: 'text', required: true, tab: 'fr' },
      { key: 'description_fr', label: 'Description (FR)', type: 'textarea', tab: 'fr', rows: 4 },
      { key: 'name_en', label: 'Nom (EN)', type: 'text', required: true, tab: 'en' },
      { key: 'description_en', label: 'Description (EN)', type: 'textarea', tab: 'en', rows: 4 },
      { key: 'type', label: 'Type', type: 'select', required: true, tab: 'general', options: certificationTypeOptions() },
      { key: 'issuing_organization', label: 'Organisation', type: 'text', required: true, tab: 'general' },
      { key: 'obtained_date', label: 'Date d’obtention', type: 'date', required: true, tab: 'general' },
      { key: 'expiry_date', label: 'Date d’expiration', type: 'date', tab: 'general' },
      { key: 'certificate_id', label: 'ID certificat', type: 'text', tab: 'general' },
      { key: 'certificate_url', label: 'URL certificat', type: 'url', tab: 'general' },
      { key: 'sort_order', label: 'Ordre', type: 'number', tab: 'general', min: 0 },
      { key: 'never_expires', label: 'N’expire jamais', type: 'checkbox', tab: 'general' },
      { key: 'is_active', label: 'Visible sur le portfolio', type: 'checkbox', tab: 'general' },
    ],
    defaults: { type: 'professional', sort_order: 1, never_expires: false, is_active: true },
    preparePayload: (payload) => ({
      ...payload,
      expiry_date: payload.never_expires ? null : payload.expiry_date || null,
    }),
  },
  languages: {
    title: 'Langues',
    fetchFn: adminApi.getLanguages,
    createFn: adminApi.createLanguage,
    updateFn: adminApi.updateLanguage,
    deleteFn: adminApi.deleteLanguage,
    toggleFn: adminApi.toggleLanguage,
    emptyLabel: 'Aucune langue enregistrée',
    columns: [
      {
        label: 'Langue',
        render: (item) => (
          <div className="admin-cell-stack">
            <strong>{`${item.flag || ''} ${item.name_fr || '—'}`.trim()}</strong>
            <span>{item.name_en || '—'}</span>
          </div>
        ),
      },
      {
        label: 'Niveau',
        render: (item) => (
          <div className="admin-cell-stack">
            <strong>{item.formatted_level || `${item.level || '—'}/5`}</strong>
            <span>{item.level_text || (item.is_native ? 'Natif' : '—')}</span>
          </div>
        ),
      },
      {
        label: 'Certification',
        render: (item) => item.certification || '—',
      },
      {
        label: 'Profil',
        render: (item) => item.is_native ? 'Langue native' : 'Langue acquise',
      },
    ],
    form: [
      { key: 'name_fr', label: 'Nom (FR)', type: 'text', required: true, tab: 'fr' },
      { key: 'description_fr', label: 'Description (FR)', type: 'textarea', tab: 'fr', rows: 4 },
      { key: 'name_en', label: 'Nom (EN)', type: 'text', required: true, tab: 'en' },
      { key: 'description_en', label: 'Description (EN)', type: 'textarea', tab: 'en', rows: 4 },
      { key: 'flag', label: 'Drapeau', type: 'text', tab: 'general', placeholder: '🇬🇧' },
      { key: 'level', label: 'Niveau', type: 'select', required: true, tab: 'general', options: levelOptions() },
      { key: 'certification', label: 'Certification', type: 'text', tab: 'general' },
      { key: 'sort_order', label: 'Ordre', type: 'number', tab: 'general', min: 0 },
      { key: 'is_native', label: 'Langue native', type: 'checkbox', tab: 'general' },
      { key: 'is_active', label: 'Visible sur le portfolio', type: 'checkbox', tab: 'general' },
    ],
    defaults: { level: 3, sort_order: 1, is_native: false, is_active: true },
    preparePayload: (payload) => ({
      ...payload,
      level: payload.level ? Number(payload.level) : null,
    }),
  },
};

export default function AdminPage() {
  const { isAdmin, logout } = useAuth();
  const [section, setSection] = useState('overview');

  if (!isAdmin) return <Navigate to="/login" replace />;

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <span style={{ color: 'var(--accent)' }}>&lt;</span>Admin<span style={{ color: 'var(--accent)' }}>/&gt;</span>
        </div>
        <nav className="admin-nav">
          {SECTIONS.map((s) => (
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

      <main className="admin-main">
        {section === 'overview' && <AdminOverview />}
        {section === 'about' && <AdminAbout />}
        {section === 'privacy' && <AdminPrivacy />}
        {section === 'contacts' && <AdminContacts />}
        {RESOURCE_CONFIGS[section] && <AdminResourceSection key={section} sectionKey={section} config={RESOURCE_CONFIGS[section]} />}
      </main>
    </div>
  );
}

function AdminOverview() {
  const { data } = useFetch(() => adminApi.getProfileStats(), []);
  const stats = data?.data;

  const statCards = [
    { key: 'completion_percentage', label: 'Profil complété', icon: 'chart-pie', color: '#6c63ff', suffix: '%' },
    { key: 'completed_required', label: 'Champs requis', icon: 'check-circle', color: '#10b981', custom: `${stats?.completed_required ?? 0}/${stats?.total_required ?? 0}` },
    { key: 'completed_optional', label: 'Champs optionnels', icon: 'star', color: '#f59e0b', custom: `${stats?.completed_optional ?? 0}/${stats?.total_optional ?? 0}` },
    { key: 'age', label: 'Âge', icon: 'birthday-cake', color: '#ec4899' },
    { key: 'has_profile_photo', label: 'Photo de profil', icon: 'image', color: '#06b6d4', format: (v) => v ? '✅' : '❌' },
    { key: 'has_cover_photo', label: 'Photo de couverture', icon: 'image', color: '#8b5cf6', format: (v) => v ? '✅' : '❌' },
    { key: 'has_social_links', label: 'Liens sociaux', icon: 'share-alt', color: '#64748b', format: (v) => v ? '✅' : '❌' },
  ];

  return (
    <div>
      <h1 className="admin-page-title">Vue d'ensemble</h1>
      {!stats ? (
        <div className="loader"><div className="loader-ring" /></div>
      ) : (
        <div className="admin-stats-grid">
          {statCards.map((card) => (
            <div key={card.key} className="admin-stat-card card">
              <div className="admin-stat-icon" style={{ background: `${card.color}20`, color: card.color }}>
                <i className={`fas fa-${card.icon}`} />
              </div>
              <div>
                <div className="admin-stat-value">
                  {card.custom ?? `${card.format ? card.format(stats[card.key]) : stats[card.key] ?? 0}${card.suffix ?? ''}`}
                </div>
                <div className="admin-stat-label">{card.label}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AdminResourceSection({ sectionKey, config }) {
  const [filters, setFilters] = useState(config.initialFilters || {});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formValues, setFormValues] = useState(buildInitialValues(config));
  const [formErrors, setFormErrors] = useState({});
  const [actionError, setActionError] = useState('');
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);

  const filterSignature = JSON.stringify(filters);
  const { data, loading, error, refetch } = useFetch(
    () => config.fetchFn(config.getFetchParams ? config.getFetchParams(filters) : undefined),
    [filterSignature],
  );

  const items = data?.data || [];

  const openCreateModal = () => {
    setEditingItem(null);
    setFormValues(buildInitialValues(config));
    setFormErrors({});
    setActionError('');
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormValues(buildInitialValues(config, item));
    setFormErrors({});
    setActionError('');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormErrors({});
    setActionError('');
  };

  const handleFieldChange = (key, value) => {
    setFormValues((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setActionError('');
    setFormErrors({});

    try {
      const payload = buildPayload(config, formValues);
      if (editingItem) {
        await config.updateFn(editingItem.id, payload);
        setNotice(`${config.title.slice(0, -1)} mis à jour.`);
      } else {
        await config.createFn(payload);
        setNotice(`${config.title.slice(0, -1)} ajouté.`);
      }
      closeModal();
      refetch();
    } catch (err) {
      setFormErrors(err?.errors || {});
      setActionError(err?.message || 'Une erreur est survenue.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    const label = getItemLabel(sectionKey, item);
    if (!window.confirm(`Supprimer "${label}" ?`)) return;
    setActionError('');
    try {
      await config.deleteFn(item.id);
      setNotice('Élément supprimé.');
      refetch();
    } catch (err) {
      setActionError(err?.message || 'Suppression impossible.');
    }
  };

  const handleToggle = async (item) => {
    setActionError('');
    try {
      await config.toggleFn(item.id);
      setNotice(item.is_active ? 'Élément désactivé.' : 'Élément activé.');
      refetch();
    } catch (err) {
      setActionError(err?.message || 'Changement de statut impossible.');
    }
  };

  const handleToggleFeatured = async (item) => {
    if (!config.toggleFeaturedFn) return;
    setActionError('');
    try {
      await config.toggleFeaturedFn(item.id);
      setNotice(item.is_featured ? 'Retiré des éléments mis en avant.' : 'Ajouté aux éléments mis en avant.');
      refetch();
    } catch (err) {
      setActionError(err?.message || 'Mise à jour impossible.');
    }
  };

  return (
    <div>
      <div className="admin-list-header">
        <div>
          <h1 className="admin-page-title">{config.title}</h1>
          <p className="admin-page-subtitle">Gestion complète: ajout, modification, visibilité et suppression.</p>
        </div>
        <div className="admin-toolbar">
          <button className="btn btn-outline btn--sm" onClick={refetch}>
            <i className="fas fa-sync" /> Actualiser
          </button>
          <button className="btn btn-primary btn--sm" onClick={openCreateModal}>
            <i className="fas fa-plus" /> Ajouter
          </button>
        </div>
      </div>

      {config.filterFields && (
        <div className="card admin-filters">
          {config.filterFields.map((field) => (
            <div key={field.key} className={`admin-filter ${field.type === 'checkbox' ? 'admin-filter--inline' : ''}`}>
              {field.type === 'checkbox' ? (
                <label className="admin-checkbox">
                  <input
                    type="checkbox"
                    checked={Boolean(filters[field.key])}
                    onChange={(e) => setFilters((current) => ({ ...current, [field.key]: e.target.checked }))}
                  />
                  <span>{field.label}</span>
                </label>
              ) : (
                <>
                  <label>{field.label}</label>
                  <select
                    value={filters[field.key] ?? ''}
                    onChange={(e) => setFilters((current) => ({ ...current, [field.key]: e.target.value }))}
                  >
                    {field.options.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {notice && <div className="admin-feedback admin-feedback--success">{notice}</div>}
      {(actionError || error) && <div className="admin-feedback admin-feedback--error">{actionError || error?.message || 'Chargement impossible.'}</div>}

      {loading ? (
        <div className="loader"><div className="loader-ring" /></div>
      ) : (
        <div className="admin-table-wrap card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>#</th>
                {config.columns.map((column) => <th key={column.label}>{column.label}</th>)}
                <th>État</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan={config.columns.length + 3} className="admin-table-empty">{config.emptyLabel}</td>
                </tr>
              ) : (
                items.map((item, index) => (
                  <tr key={item.id}>
                    <td className="admin-table-id">{index + 1}</td>
                    {config.columns.map((column) => <td key={column.label}>{column.render(item)}</td>)}
                    <td>
                      <div className="admin-status-stack">
                        <span className={`admin-chip ${item.is_active ? 'admin-chip--green' : 'admin-chip--rose'}`}>
                          {item.is_active ? 'Actif' : 'Inactif'}
                        </span>
                        {item.is_featured && <span className="admin-chip admin-chip--gold">Vedette</span>}
                        {item.is_current && <span className="admin-chip admin-chip--blue">En cours</span>}
                        {item.is_native && <span className="admin-chip admin-chip--violet">Natif</span>}
                      </div>
                    </td>
                    <td>
                      <div className="admin-actions">
                        <button type="button" className="admin-icon-btn" title="Modifier" onClick={() => openEditModal(item)}>
                          <i className="fas fa-pen" />
                        </button>
                        <button
                          type="button"
                          className={`admin-icon-btn ${item.is_active ? 'admin-icon-btn--warning' : 'admin-icon-btn--success'}`}
                          title={item.is_active ? 'Désactiver' : 'Activer'}
                          onClick={() => handleToggle(item)}
                        >
                          <i className={`fas fa-${item.is_active ? 'pause' : 'play'}`} />
                        </button>
                        {config.toggleFeaturedFn && (
                          <button
                            type="button"
                            className={`admin-icon-btn ${item.is_featured ? 'admin-icon-btn--gold' : ''}`}
                            title={item.is_featured ? 'Retirer de la sélection' : 'Mettre en vedette'}
                            onClick={() => handleToggleFeatured(item)}
                          >
                            <i className="fas fa-star" />
                          </button>
                        )}
                        <button type="button" className="admin-icon-btn admin-icon-btn--danger" title="Supprimer" onClick={() => handleDelete(item)}>
                          <i className="fas fa-trash" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <p className="admin-note">
        <i className="fas fa-info-circle" /> Les formulaires sont branchés sur l’API admin et reprennent la logique de l’ancien back-office avec le style actuel.
      </p>

      {isModalOpen && (
        <AdminFormModal
          key={`${sectionKey}-${editingItem?.id || 'new'}`}
          title={editingItem ? `Modifier ${getSingularLabel(config.title)}` : `Ajouter ${getSingularLabel(config.title)}`}
          config={config}
          values={formValues}
          errors={formErrors}
          onChange={handleFieldChange}
          onClose={closeModal}
          onSubmit={handleSubmit}
          saving={saving}
          actionError={actionError}
        />
      )}
    </div>
  );
}

function AdminFormModal({ title, config, values, errors, onChange, onClose, onSubmit, saving, actionError }) {
  const tabs = ['fr', 'en', 'general'].filter((tab) => config.form.some((field) => (field.tab || 'general') === tab));
  const [activeTab, setActiveTab] = useState(tabs[0] || 'general');

  return (
    <div className="admin-modal-backdrop" onClick={onClose}>
      <div className="admin-modal card" onClick={(e) => e.stopPropagation()}>
        <div className="admin-modal__header">
          <div>
            <h2 className="admin-modal__title">{title}</h2>
            <p className="admin-modal__subtitle">Complète les champs utiles puis enregistre.</p>
          </div>
          <button type="button" className="admin-modal__close" onClick={onClose}>
            <i className="fas fa-times" />
          </button>
        </div>

        {tabs.length > 1 && (
          <div className="admin-tabs">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                className={`admin-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === 'fr' ? 'Français' : tab === 'en' ? 'English' : 'Général'}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={onSubmit} className="admin-form">
          <div className="admin-form-grid">
            {config.form
              .filter((field) => (tabs.length > 1 ? (field.tab || 'general') === activeTab : true))
              .map((field) => (
                <AdminField
                  key={field.key}
                  field={field}
                  value={values[field.key]}
                  error={errors[field.key]?.[0]}
                  onChange={(value) => onChange(field.key, value)}
                  values={values}
                />
              ))}
          </div>

          {actionError && <div className="admin-feedback admin-feedback--error">{actionError}</div>}

          <div className="admin-modal__actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>Annuler</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              <i className={`fas fa-${saving ? 'spinner fa-spin' : 'save'}`} /> {saving ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function AdminField({ field, value, error, onChange, values }) {
  const commonProps = {
    id: field.key,
    name: field.key,
    required: field.required,
    placeholder: field.placeholder,
    disabled: field.disabledWhen?.(values),
  };

  if (field.type === 'checkbox') {
    return (
      <label className="admin-checkbox admin-checkbox--field">
        <input
          {...commonProps}
          type="checkbox"
          checked={Boolean(value)}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span>{field.label}</span>
      </label>
    );
  }

  return (
    <div className={`admin-field ${field.type === 'textarea' ? 'admin-field--full' : ''}`}>
      <label htmlFor={field.key}>{field.label}{field.required ? ' *' : ''}</label>

      {field.type === 'textarea' ? (
        <textarea
          {...commonProps}
          rows={field.rows || 4}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : field.type === 'select' ? (
        <select
          {...commonProps}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
        >
          {field.options.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      ) : (
        <input
          {...commonProps}
          type={field.type === 'tags' ? 'text' : field.type}
          min={field.min}
          value={field.type === 'tags' ? formatTagInput(value) : value ?? ''}
          onChange={(e) => onChange(field.type === 'number' ? e.target.value : e.target.value)}
        />
      )}

      {error && <p className="admin-field__error">{error}</p>}
    </div>
  );
}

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
          ) : contacts.map((contact) => (
            <div key={contact.id} className={`card contact-msg ${!contact.is_read ? 'contact-msg--unread' : ''}`}>
              <div className="contact-msg__header">
                <div>
                  <strong className="contact-msg__name">{contact.name}</strong>
                  <span className="contact-msg__email">{contact.email}</span>
                </div>
                <div className="contact-msg__meta">
                  <span className="contact-msg__date">{new Date(contact.created_at).toLocaleDateString('fr-FR')}</span>
                  {!contact.is_read && (
                    <button className="btn btn-primary btn--sm" onClick={() => markRead(contact.id)}>
                      <i className="fas fa-check" /> Marquer lu
                    </button>
                  )}
                </div>
              </div>
              <p className="contact-msg__subject"><strong>Sujet :</strong> {contact.subject}</p>
              <p className="contact-msg__body">{contact.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AdminAbout() {
  const { data, loading, refetch } = useFetch(() => adminApi.getProfile(), []);
  const profile = data?.data;
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingPhoto, setDeletingPhoto] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [errors, setErrors] = useState({});
  const [profilePhotoFile, setProfilePhotoFile] = useState(null);
  const [coverPhotoFile, setCoverPhotoFile] = useState(null);
  const [profilePhotoPreview, setProfilePhotoPreview] = useState('');
  const [coverPhotoPreview, setCoverPhotoPreview] = useState('');

  const values = form || buildProfileInitialValues(profile);

  const handleChange = (key, value) => {
    setForm((current) => ({ ...(current || buildProfileInitialValues(profile)), [key]: value }));
  };

  const handlePhotoInput = (type, file) => {
    if (!file) return;
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setError('Format d’image non supporté. Utilise JPG, PNG, GIF ou WebP.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError('Le fichier dépasse 2MB.');
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setError('');

    if (type === 'profile') {
      setProfilePhotoFile(file);
      setProfilePhotoPreview(previewUrl);
    } else {
      setCoverPhotoFile(file);
      setCoverPhotoPreview(previewUrl);
    }
  };

  const handleDeletePhoto = async (type) => {
    if (!profile?.id) {
      if (type === 'profile') {
        setProfilePhotoFile(null);
        setProfilePhotoPreview('');
      } else {
        setCoverPhotoFile(null);
        setCoverPhotoPreview('');
      }
      return;
    }

    setDeletingPhoto(type);
    setError('');
    setErrors({});
    try {
      if (type === 'profile') {
        await adminApi.deleteProfilePhoto(profile.id);
        setProfilePhotoFile(null);
        setProfilePhotoPreview('');
      } else {
        await adminApi.deleteCoverPhoto(profile.id);
        setCoverPhotoFile(null);
        setCoverPhotoPreview('');
      }
      setNotice(type === 'profile' ? 'Photo de profil supprimée.' : 'Photo de couverture supprimée.');
      setForm((current) => {
        const next = { ...(current || buildProfileInitialValues(profile)) };
        next[type === 'profile' ? 'profile_photo' : 'cover_photo'] = '';
        return next;
      });
      refetch();
    } catch (err) {
      setError(err?.message || 'Suppression impossible.');
    } finally {
      setDeletingPhoto('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setNotice('');
    setError('');
    setErrors({});

    const payload = buildProfilePayload(values, { profilePhotoFile, coverPhotoFile });

    try {
      if (profile?.id) {
        await adminApi.updateProfile(profile.id, payload);
      } else {
        await adminApi.createProfile(payload);
      }
      setNotice('Profil public enregistré.');
      setForm(null);
      setProfilePhotoFile(null);
      setCoverPhotoFile(null);
      setProfilePhotoPreview('');
      setCoverPhotoPreview('');
      refetch();
    } catch (err) {
      setError(err?.message || 'Enregistrement impossible.');
      setErrors(err?.errors || {});
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="admin-list-header">
        <div>
          <h1 className="admin-page-title">À propos</h1>
          <p className="admin-page-subtitle">Informations du profil public affichées sur le portfolio.</p>
        </div>
      </div>

      {notice && <div className="admin-feedback admin-feedback--success">{notice}</div>}
      {error && <div className="admin-feedback admin-feedback--error">{error}</div>}

      {loading ? (
        <div className="loader"><div className="loader-ring" /></div>
      ) : (
        <form className="card admin-form" onSubmit={handleSubmit}>
          <div className="admin-photo-grid">
            <div className="admin-photo-card">
              <div className="admin-photo-card__media admin-photo-card__media--cover">
                {coverPhotoPreview || values.cover_photo ? (
                  <img src={coverPhotoPreview || values.cover_photo} alt="Couverture" className="admin-photo-card__image" />
                ) : (
                  <div className="admin-photo-card__placeholder">
                    <i className="fas fa-image" />
                    <span>Aucune couverture</span>
                  </div>
                )}
              </div>
              <div className="admin-photo-card__body">
                <div>
                  <strong>Photo de couverture</strong>
                  <p>Format large recommandé, max 2MB.</p>
                </div>
                <div className="admin-photo-card__actions">
                  <label className="btn btn-outline btn--sm">
                    <i className="fas fa-upload" /> Choisir
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/jpg,image/gif,image/webp"
                      hidden
                      onChange={(event) => handlePhotoInput('cover', event.target.files?.[0])}
                    />
                  </label>
                  {(coverPhotoPreview || values.cover_photo) && (
                    <button type="button" className="btn btn-outline btn--sm admin-btn-danger" disabled={deletingPhoto === 'cover'} onClick={() => handleDeletePhoto('cover')}>
                      <i className={`fas fa-${deletingPhoto === 'cover' ? 'spinner fa-spin' : 'trash'}`} /> Supprimer
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="admin-photo-card">
              <div className="admin-photo-card__media admin-photo-card__media--profile">
                {profilePhotoPreview || values.profile_photo ? (
                  <img src={profilePhotoPreview || values.profile_photo} alt="Profil" className="admin-photo-card__image admin-photo-card__image--round" />
                ) : (
                  <div className="admin-photo-card__placeholder admin-photo-card__placeholder--round">
                    <i className="fas fa-user" />
                    <span>Aucune photo</span>
                  </div>
                )}
              </div>
              <div className="admin-photo-card__body">
                <div>
                  <strong>Photo de profil</strong>
                  <p>Image carrée recommandée, max 2MB.</p>
                </div>
                <div className="admin-photo-card__actions">
                  <label className="btn btn-outline btn--sm">
                    <i className="fas fa-upload" /> Choisir
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/jpg,image/gif,image/webp"
                      hidden
                      onChange={(event) => handlePhotoInput('profile', event.target.files?.[0])}
                    />
                  </label>
                  {(profilePhotoPreview || values.profile_photo) && (
                    <button type="button" className="btn btn-outline btn--sm admin-btn-danger" disabled={deletingPhoto === 'profile'} onClick={() => handleDeletePhoto('profile')}>
                      <i className={`fas fa-${deletingPhoto === 'profile' ? 'spinner fa-spin' : 'trash'}`} /> Supprimer
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="admin-form-grid">
            <AdminField field={{ key: 'first_name', label: 'Prénom', type: 'text', required: true }} value={values.first_name} error={errors.first_name?.[0]} onChange={(value) => handleChange('first_name', value)} values={values} />
            <AdminField field={{ key: 'last_name', label: 'Nom', type: 'text', required: true }} value={values.last_name} error={errors.last_name?.[0]} onChange={(value) => handleChange('last_name', value)} values={values} />
            <AdminField field={{ key: 'email', label: 'Email public', type: 'email', required: true }} value={values.email} error={errors.email?.[0]} onChange={(value) => handleChange('email', value)} values={values} />
            <AdminField field={{ key: 'phone', label: 'Téléphone', type: 'text' }} value={values.phone} error={errors.phone?.[0]} onChange={(value) => handleChange('phone', value)} values={values} />
            <AdminField field={{ key: 'address', label: 'Adresse', type: 'text' }} value={values.address} error={errors.address?.[0]} onChange={(value) => handleChange('address', value)} values={values} />
            <AdminField field={{ key: 'birthdate', label: 'Date de naissance', type: 'date' }} value={values.birthdate} error={errors.birthdate?.[0]} onChange={(value) => handleChange('birthdate', value)} values={values} />
            <AdminField field={{ key: 'job_title_fr', label: 'Poste (FR)', type: 'text' }} value={values.job_title_fr} error={errors.job_title_fr?.[0]} onChange={(value) => handleChange('job_title_fr', value)} values={values} />
            <AdminField field={{ key: 'job_title_en', label: 'Poste (EN)', type: 'text' }} value={values.job_title_en} error={errors.job_title_en?.[0]} onChange={(value) => handleChange('job_title_en', value)} values={values} />
            <AdminField field={{ key: 'tagline_fr', label: 'Accroche (FR)', type: 'text' }} value={values.tagline_fr} error={errors.tagline_fr?.[0]} onChange={(value) => handleChange('tagline_fr', value)} values={values} />
            <AdminField field={{ key: 'tagline_en', label: 'Accroche (EN)', type: 'text' }} value={values.tagline_en} error={errors.tagline_en?.[0]} onChange={(value) => handleChange('tagline_en', value)} values={values} />
            <AdminField field={{ key: 'bio_fr', label: 'Bio (FR)', type: 'textarea', rows: 5 }} value={values.bio_fr} error={errors.bio_fr?.[0]} onChange={(value) => handleChange('bio_fr', value)} values={values} />
            <AdminField field={{ key: 'bio_en', label: 'Bio (EN)', type: 'textarea', rows: 5 }} value={values.bio_en} error={errors.bio_en?.[0]} onChange={(value) => handleChange('bio_en', value)} values={values} />
            <AdminField field={{ key: 'linkedin_url', label: 'LinkedIn', type: 'url' }} value={values.linkedin_url} error={errors.linkedin_url?.[0]} onChange={(value) => handleChange('linkedin_url', value)} values={values} />
            <AdminField field={{ key: 'github_url', label: 'GitHub', type: 'url' }} value={values.github_url} error={errors.github_url?.[0]} onChange={(value) => handleChange('github_url', value)} values={values} />
            <AdminField field={{ key: 'twitter_url', label: 'Twitter / X', type: 'url' }} value={values.twitter_url} error={errors.twitter_url?.[0]} onChange={(value) => handleChange('twitter_url', value)} values={values} />
            <AdminField field={{ key: 'website_url', label: 'Site web', type: 'url' }} value={values.website_url} error={errors.website_url?.[0]} onChange={(value) => handleChange('website_url', value)} values={values} />
            <AdminField field={{ key: 'show_email', label: 'Afficher email', type: 'checkbox' }} value={values.show_email} error={errors.show_email?.[0]} onChange={(value) => handleChange('show_email', value)} values={values} />
            <AdminField field={{ key: 'show_phone', label: 'Afficher téléphone', type: 'checkbox' }} value={values.show_phone} error={errors.show_phone?.[0]} onChange={(value) => handleChange('show_phone', value)} values={values} />
            <AdminField field={{ key: 'show_address', label: 'Afficher adresse', type: 'checkbox' }} value={values.show_address} error={errors.show_address?.[0]} onChange={(value) => handleChange('show_address', value)} values={values} />
            <AdminField field={{ key: 'show_age', label: 'Afficher âge', type: 'checkbox' }} value={values.show_age} error={errors.show_age?.[0]} onChange={(value) => handleChange('show_age', value)} values={values} />
            <AdminField field={{ key: 'is_active', label: 'Profil actif', type: 'checkbox' }} value={values.is_active} error={errors.is_active?.[0]} onChange={(value) => handleChange('is_active', value)} values={values} />
          </div>

          <div className="admin-modal__actions">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              <i className={`fas fa-${saving ? 'spinner fa-spin' : 'save'}`} /> {saving ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function AdminPrivacy() {
  const { user } = useAuth();
  const [mode, setMode] = useState('credentials');
  const [form, setForm] = useState({
    current_password: '',
    email: user?.email || '',
    password: '',
    password_confirmation: '',
  });
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setNotice('');
    setError('');
    setErrors({});

    try {
      if (mode === 'credentials') {
        await authApi.updateCredentials(form);
      } else if (mode === 'email') {
        await authApi.updateEmail({
          current_password: form.current_password,
          email: form.email,
        });
      } else {
        await authApi.updatePassword({
          current_password: form.current_password,
          password: form.password,
          password_confirmation: form.password_confirmation,
        });
      }
      setNotice('Informations de confidentialité mises à jour.');
      setForm((current) => ({
        ...current,
        current_password: '',
        password: '',
        password_confirmation: '',
      }));
    } catch (err) {
      setError(err?.message || 'Mise à jour impossible.');
      setErrors(err?.errors || {});
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="admin-list-header">
        <div>
          <h1 className="admin-page-title">Confidentialité</h1>
          <p className="admin-page-subtitle">Gestion de l’email d’administration et du mot de passe.</p>
        </div>
      </div>

      {notice && <div className="admin-feedback admin-feedback--success">{notice}</div>}
      {error && <div className="admin-feedback admin-feedback--error">{error}</div>}

      <div className="card">
        <div className="admin-tabs" style={{ marginBottom: '20px' }}>
          <button type="button" className={`admin-tab ${mode === 'credentials' ? 'active' : ''}`} onClick={() => setMode('credentials')}>Email + mot de passe</button>
          <button type="button" className={`admin-tab ${mode === 'email' ? 'active' : ''}`} onClick={() => setMode('email')}>Email seulement</button>
          <button type="button" className={`admin-tab ${mode === 'password' ? 'active' : ''}`} onClick={() => setMode('password')}>Mot de passe seulement</button>
        </div>

        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <AdminField field={{ key: 'current_password', label: 'Mot de passe actuel', type: 'password', required: true }} value={form.current_password} error={errors.current_password?.[0]} onChange={(value) => setForm((current) => ({ ...current, current_password: value }))} values={form} />
            {(mode === 'credentials' || mode === 'email') && (
              <AdminField field={{ key: 'email', label: 'Nouvel email', type: 'email', required: true }} value={form.email} error={errors.email?.[0]} onChange={(value) => setForm((current) => ({ ...current, email: value }))} values={form} />
            )}
            {(mode === 'credentials' || mode === 'password') && (
              <AdminField field={{ key: 'password', label: 'Nouveau mot de passe', type: 'password', required: true }} value={form.password} error={errors.password?.[0]} onChange={(value) => setForm((current) => ({ ...current, password: value }))} values={form} />
            )}
            {(mode === 'credentials' || mode === 'password') && (
              <AdminField field={{ key: 'password_confirmation', label: 'Confirmation du mot de passe', type: 'password', required: true }} value={form.password_confirmation} error={errors.password_confirmation?.[0]} onChange={(value) => setForm((current) => ({ ...current, password_confirmation: value }))} values={form} />
            )}
          </div>

          <div className="admin-privacy-note">
            Le mot de passe actuel est toujours requis pour confirmer les modifications sensibles.
          </div>

          <div className="admin-modal__actions">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              <i className={`fas fa-${saving ? 'spinner fa-spin' : 'shield-alt'}`} /> {saving ? 'Mise à jour...' : 'Mettre à jour'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function buildInitialValues(config, item = {}) {
  return config.form.reduce((acc, field) => {
    const incoming = item[field.key];
    if (field.type === 'checkbox') {
      acc[field.key] = incoming ?? config.defaults?.[field.key] ?? false;
    } else if (field.type === 'tags') {
      acc[field.key] = incoming ?? config.defaults?.[field.key] ?? [];
    } else {
      acc[field.key] = incoming ?? config.defaults?.[field.key] ?? '';
    }
    return acc;
  }, {});
}

function buildPayload(config, values) {
  const payload = config.form.reduce((acc, field) => {
    let value = values[field.key];

    if (field.type === 'tags') value = normalizeArray(value);
    if (field.type === 'number') value = value === '' ? null : Number(value);
    if (field.type === 'checkbox') value = Boolean(value);
    if (typeof value === 'string') value = value.trim();

    acc[field.key] = value;
    return acc;
  }, {});

  return config.preparePayload ? config.preparePayload(payload) : payload;
}

function normalizeArray(value) {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (!value) return [];
  return String(value)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function formatTagInput(value) {
  return Array.isArray(value) ? value.join(', ') : value || '';
}

function formatDateValue(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString('fr-FR');
}

function formatPeriod(start, end, isCurrent = false) {
  if (!start && !end) return '—';
  const startLabel = start ? formatDateValue(start) : '—';
  const endLabel = isCurrent ? 'En cours' : (end ? formatDateValue(end) : '—');
  return `${startLabel} → ${endLabel}`;
}

function formatYearPeriod(start, end, isCurrent = false) {
  if (!start && !end) return '—';
  return `${start || '—'} → ${isCurrent ? 'En cours' : (end || '—')}`;
}

function renderInlineTags(items) {
  const normalized = normalizeArray(items);
  if (!normalized.length) return '—';
  return (
    <div className="admin-inline-tags">
      {normalized.slice(0, 4).map((item) => <span key={item} className="admin-chip admin-chip--light">{item}</span>)}
      {normalized.length > 4 && <span className="admin-chip admin-chip--light">+{normalized.length - 4}</span>}
    </div>
  );
}

function getSingularLabel(label) {
  if (label.endsWith('s')) return label.slice(0, -1).toLowerCase();
  return label.toLowerCase();
}

function getItemLabel(sectionKey, item) {
  switch (sectionKey) {
    case 'experiences':
      return item.title_fr || item.title_en || item.company || `#${item.id}`;
    case 'educations':
      return item.degree_fr || item.degree_en || item.institution || `#${item.id}`;
    case 'skills':
      return item.name_fr || item.name_en || `#${item.id}`;
    case 'projects':
      return item.title || item.title_fr || `#${item.id}`;
    case 'certifications':
      return item.name_fr || item.name_en || item.certificate_id || `#${item.id}`;
    case 'languages':
      return item.name_fr || item.name_en || `#${item.id}`;
    default:
      return `#${item.id}`;
  }
}

function levelOptions() {
  return [
    { value: 1, label: '1 / 5' },
    { value: 2, label: '2 / 5' },
    { value: 3, label: '3 / 5' },
    { value: 4, label: '4 / 5' },
    { value: 5, label: '5 / 5' },
  ];
}

function projectStatusOptions() {
  return [
    { value: 'completed', label: 'Terminé' },
    { value: 'in_progress', label: 'En cours' },
    { value: 'planned', label: 'Planifié' },
    { value: 'archived', label: 'Archivé' },
  ];
}

function certificationTypeOptions(includeAll = false) {
  const options = [
    { value: 'professional', label: 'Professional' },
    { value: 'training', label: 'Training' },
  ];

  return includeAll ? [{ value: '', label: 'Tous les types' }, ...options] : options;
}

function buildProfileInitialValues(profile) {
  return {
    first_name: profile?.first_name || '',
    last_name: profile?.last_name || '',
    email: profile?.email || '',
    phone: profile?.phone || '',
    address: profile?.address || '',
    birthdate: profile?.birthdate ? String(profile.birthdate).slice(0, 10) : '',
    job_title_fr: profile?.job_title_fr || '',
    job_title_en: profile?.job_title_en || '',
    tagline_fr: profile?.tagline_fr || '',
    tagline_en: profile?.tagline_en || '',
    bio_fr: profile?.bio_fr || '',
    bio_en: profile?.bio_en || '',
    profile_photo: profile?.profile_photo || '',
    cover_photo: profile?.cover_photo || '',
    linkedin_url: profile?.linkedin_url || '',
    github_url: profile?.github_url || '',
    twitter_url: profile?.twitter_url || '',
    website_url: profile?.website_url || '',
    show_email: profile?.show_email ?? true,
    show_phone: profile?.show_phone ?? true,
    show_address: profile?.show_address ?? true,
    show_age: profile?.show_age ?? true,
    is_active: profile?.is_active ?? true,
  };
}

function sanitizeProfilePayload(values) {
  return Object.fromEntries(
    Object.entries(values).map(([key, value]) => {
      if (typeof value === 'string') return [key, value.trim()];
      return [key, value];
    }),
  );
}

function buildProfilePayload(values, files = {}) {
  const payload = sanitizeProfilePayload(values);
  const hasFiles = files.profilePhotoFile || files.coverPhotoFile;
  const { profile_photo, cover_photo, ...payloadWithoutPhotoPaths } = payload;

  if (!hasFiles) return payloadWithoutPhotoPaths;

  const formData = new FormData();
  Object.entries(payloadWithoutPhotoPaths).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      formData.append(key, typeof value === 'boolean' ? String(value ? 1 : 0) : String(value));
    } else if (typeof value === 'boolean') {
      formData.append(key, '0');
    }
  });
  if (files.profilePhotoFile) formData.append('profile_photo', files.profilePhotoFile);
  if (files.coverPhotoFile) formData.append('cover_photo', files.coverPhotoFile);
  return formData;
}
