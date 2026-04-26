// ============================================================
//  API Service — Aurlus Portfolio
//  Base URL: à configurer selon votre backend
// ============================================================

const BASE_URL = import.meta.env.VITE_API_URL || 'https://aurlus-api.ai4smartbusiness.com/api';

// Helper fetch avec gestion d'erreurs
async function apiFetch(endpoint, options = {}) {
  const token = localStorage.getItem('auth_token');
  const isFormData = options.body instanceof FormData;
  const headers = {
    'Accept': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };
  if (!isFormData) {
    headers['Content-Type'] = headers['Content-Type'] || 'application/json';
  }

  const res = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });
  const contentType = res.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await res.json() : null;

  if (!res.ok) {
    throw { status: res.status, ...data };
  }

  return data;
}

// ──────────────────────────────────────────
//  PUBLIC PORTFOLIO ENDPOINTS
// ──────────────────────────────────────────

export const portfolioApi = {
  // Profile
  getProfile: (locale = 'fr') =>
    apiFetch(`/portfolio/profile?locale=${locale}`),

  // Experiences
  getExperiences: (locale = 'fr') =>
    apiFetch(`/portfolio/experiences?locale=${locale}`),
  getExperience: (id, locale = 'fr') =>
    apiFetch(`/portfolio/experiences/${id}?locale=${locale}`),

  // Educations
  getEducations: (locale = 'fr') =>
    apiFetch(`/portfolio/educations?locale=${locale}`),
  getEducation: (id, locale = 'fr') =>
    apiFetch(`/portfolio/educations/${id}?locale=${locale}`),

  // Certifications
  getCertifications: (locale = 'fr') =>
    apiFetch(`/portfolio/certifications?locale=${locale}`),
  getCertificationsGrouped: (locale = 'fr') =>
    apiFetch(`/portfolio/certifications/grouped?locale=${locale}`),
  getCertification: (id, locale = 'fr') =>
    apiFetch(`/portfolio/certifications/${id}?locale=${locale}`),
  getCertificationsStats: () =>
    apiFetch(`/portfolio/certifications-stats`),

  // Languages
  getLanguages: (locale = 'fr') =>
    apiFetch(`/portfolio/languages?locale=${locale}`),
  getLanguage: (id, locale = 'fr') =>
    apiFetch(`/portfolio/languages/${id}?locale=${locale}`),
  getLanguagesStats: () =>
    apiFetch(`/portfolio/languages-stats`),

  // Skills
  getSkills: (locale = 'fr') =>
    apiFetch(`/portfolio/skills?locale=${locale}`),
  getSkill: (id, locale = 'fr') =>
    apiFetch(`/portfolio/skills/${id}?locale=${locale}`),
  getSkillsStats: () =>
    apiFetch(`/portfolio/skills-stats`),
  getSkillsCategories: (locale = 'fr') =>
    apiFetch(`/portfolio/skills-categories?locale=${locale}`),

  // Projects
  getProjects: () =>
    apiFetch(`/portfolio/projects`),
  getProject: (id) =>
    apiFetch(`/portfolio/projects/${id}`),
  getProjectsStats: () =>
    apiFetch(`/portfolio/projects-stats`),

  // Contact
  sendContact: (payload) =>
    apiFetch(`/portfolio/contact/send`, { method: 'POST', body: JSON.stringify(payload) }),
};

// ──────────────────────────────────────────
//  AUTH ENDPOINTS
// ──────────────────────────────────────────

export const authApi = {
  login: (email, password) =>
    apiFetch(`/auth/login`, { method: 'POST', body: JSON.stringify({ email, password }) }),

  logout: () =>
    apiFetch(`/auth/logout`, { method: 'POST' }),

  getCurrentUser: () =>
    apiFetch(`/user`),

  updateCredentials: (payload) =>
    apiFetch(`/auth/update-credentials`, { method: 'PUT', body: JSON.stringify(payload) }),

  updateEmail: (payload) =>
    apiFetch(`/auth/update-email`, { method: 'PUT', body: JSON.stringify(payload) }),

  updatePassword: (payload) =>
    apiFetch(`/auth/update-password`, { method: 'PUT', body: JSON.stringify(payload) }),
};

// ──────────────────────────────────────────
//  ADMIN ENDPOINTS
// ──────────────────────────────────────────

export const adminApi = {
  // Profile
  getProfile: () => apiFetch(`/admin/profile`),
  createProfile: (payload) =>
    apiFetch(`/admin/profile`, { method: 'POST', body: payload instanceof FormData ? payload : JSON.stringify(payload) }),
  updateProfile: (id, payload) =>
    apiFetch(`/admin/profile/${id}`, {
      method: payload instanceof FormData ? 'POST' : 'PUT',
      body: payload instanceof FormData ? withMethodOverride(payload, 'PUT') : JSON.stringify(payload),
    }),
  getProfileStats: () => apiFetch(`/admin/profile/stats`),
  toggleProfileStatus: (id) =>
    apiFetch(`/admin/profile/${id}/toggle-status`, { method: 'PATCH' }),
  deleteProfilePhoto: (id) =>
    apiFetch(`/admin/profile/${id}/profile-photo`, { method: 'DELETE' }),
  deleteCoverPhoto: (id) =>
    apiFetch(`/admin/profile/${id}/cover-photo`, { method: 'DELETE' }),

  // Experiences
  getExperiences: (activeOnly) =>
    apiFetch(`/admin/experiences${activeOnly !== undefined ? `?active_only=${activeOnly}` : ''}`),
  createExperience: (payload) =>
    apiFetch(`/admin/experiences`, { method: 'POST', body: JSON.stringify(payload) }),
  updateExperience: (id, payload) =>
    apiFetch(`/admin/experiences/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteExperience: (id) =>
    apiFetch(`/admin/experiences/${id}`, { method: 'DELETE' }),
  toggleExperience: (id) =>
    apiFetch(`/admin/experiences/${id}/toggle-status`, { method: 'PATCH' }),
  reorderExperiences: (experiences) =>
    apiFetch(`/admin/experiences/update-order`, { method: 'PUT', body: JSON.stringify({ experiences }) }),

  // Educations
  getEducations: () => apiFetch(`/admin/educations`),
  createEducation: (payload) =>
    apiFetch(`/admin/educations`, { method: 'POST', body: JSON.stringify(payload) }),
  updateEducation: (id, payload) =>
    apiFetch(`/admin/educations/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteEducation: (id) =>
    apiFetch(`/admin/educations/${id}`, { method: 'DELETE' }),
  toggleEducation: (id) =>
    apiFetch(`/admin/educations/${id}/toggle-status`, { method: 'PATCH' }),

  // Certifications
  getCertifications: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return apiFetch(`/admin/certifications${q ? `?${q}` : ''}`);
  },
  createCertification: (payload) =>
    apiFetch(`/admin/certifications`, { method: 'POST', body: JSON.stringify(payload) }),
  updateCertification: (id, payload) =>
    apiFetch(`/admin/certifications/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteCertification: (id) =>
    apiFetch(`/admin/certifications/${id}`, { method: 'DELETE' }),
  toggleCertification: (id) =>
    apiFetch(`/admin/certifications/${id}/toggle-status`, { method: 'PATCH' }),
  getCertificationsStats: () => apiFetch(`/admin/certifications/stats`),

  // Languages
  getLanguages: () => apiFetch(`/admin/languages`),
  createLanguage: (payload) =>
    apiFetch(`/admin/languages`, { method: 'POST', body: JSON.stringify(payload) }),
  updateLanguage: (id, payload) =>
    apiFetch(`/admin/languages/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteLanguage: (id) =>
    apiFetch(`/admin/languages/${id}`, { method: 'DELETE' }),
  toggleLanguage: (id) =>
    apiFetch(`/admin/languages/${id}/toggle-status`, { method: 'PATCH' }),

  // Skills
  getSkills: () => apiFetch(`/admin/skills`),
  createSkill: (payload) =>
    apiFetch(`/admin/skills`, { method: 'POST', body: JSON.stringify(payload) }),
  updateSkill: (id, payload) =>
    apiFetch(`/admin/skills/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteSkill: (id) =>
    apiFetch(`/admin/skills/${id}`, { method: 'DELETE' }),
  toggleSkill: (id) =>
    apiFetch(`/admin/skills/${id}/toggle-status`, { method: 'PATCH' }),
  toggleFeaturedSkill: (id) =>
    apiFetch(`/admin/skills/${id}/toggle-featured`, { method: 'PATCH' }),
  getSkillsStats: () => apiFetch(`/admin/skills/stats`),

  // Projects
  getProjects: () => apiFetch(`/admin/projects`),
  createProject: (payload) =>
    apiFetch(`/admin/projects`, { method: 'POST', body: JSON.stringify(payload) }),
  updateProject: (id, payload) =>
    apiFetch(`/admin/projects/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteProject: (id) =>
    apiFetch(`/admin/projects/${id}`, { method: 'DELETE' }),
  toggleProject: (id) =>
    apiFetch(`/admin/projects/${id}/toggle-status`, { method: 'PATCH' }),
  toggleFeaturedProject: (id) =>
    apiFetch(`/admin/projects/${id}/toggle-featured`, { method: 'PATCH' }),
  getProjectsStats: () => apiFetch(`/admin/projects/stats`),

  // Contacts
  getContacts: (unreadOnly = false) =>
    apiFetch(`/admin/contacts${unreadOnly ? '?unread_only=true' : ''}`),
  markContactRead: (id) =>
    apiFetch(`/admin/contacts/${id}/mark-read`, { method: 'PATCH' }),
};

export default { portfolioApi, authApi, adminApi };

function withMethodOverride(formData, method) {
  if (formData.has('_method')) {
    formData.set('_method', method);
    return formData;
  }

  formData.append('_method', method);
  return formData;
}
