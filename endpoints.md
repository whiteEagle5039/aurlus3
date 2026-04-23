# API Endpoints Documentation - Aurlus Portfolio Backend

## Table des matières
1. [Authentication](#authentication)
2. [Portfolio (Public)](#portfolio-public)
3. [Admin - Protected Routes](#admin---protected-routes)

---

## Authentication

### 1. Login
- **URL**: `POST /api/auth/login`
- **Auth**: ❌ No
- **Description**: Authentifier un utilisateur

**Payload esperé:**
```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```

**Réponse (200 OK):**
```json
{
  "user": {
    "id": 1,
    "email": "admin@example.com",
    "name": "Admin User",
    "created_at": "2025-09-10T07:09:22.000000Z",
    "updated_at": "2025-09-10T07:09:22.000000Z"
  },
  "token": "1|AbCdEfGhIjKlMnOpQrStUvWxYz..."
}
```

**Erreur (401 Unauthorized):**
```json
{
  "message": "Invalid credentials"
}
```

---

### 2. Logout
- **URL**: `POST /api/auth/logout`
- **Auth**: ✅ Yes (Sanctum)
- **Description**: Déconnecter l'utilisateur

**Payload esperé:** Aucun (headers Auth requis)

**Réponse (200 OK):**
```json
{
  "message": "Logged out successfully"
}
```

---

### 3. Update Credentials (Email & Password)
- **URL**: `PUT /api/auth/update-credentials`
- **Auth**: ✅ Yes (Sanctum)
- **Description**: Mettre à jour l'email ET le mot de passe simultanément

**Payload esperé:**
```json
{
  "current_password": "oldPassword123!",
  "email": "newemail@example.com",
  "password": "NewPassword123!",
  "password_confirmation": "NewPassword123!"
}
```

**Réponse (200 OK):**
```json
{
  "message": "Informations de connexion mises à jour avec succès",
  "user": {
    "id": 1,
    "email": "newemail@example.com",
    "name": "Admin User",
    "created_at": "2025-09-10T07:09:22.000000Z",
    "updated_at": "2025-10-23T14:30:00.000000Z"
  },
  "token": "1|NewTokenAbCdEfGhIjKlMnOpQrStUvWxYz..."
}
```

**Erreur (422 Unprocessable):**
```json
{
  "message": "Le mot de passe actuel est incorrect",
  "errors": {
    "current_password": ["Le mot de passe actuel est incorrect"]
  }
}
```

---

### 4. Update Email Only
- **URL**: `PUT /api/auth/update-email`
- **Auth**: ✅ Yes (Sanctum)
- **Description**: Mettre à jour uniquement l'email

**Payload esperé:**
```json
{
  "current_password": "currentPassword123!",
  "email": "newemail@example.com"
}
```

**Réponse (200 OK):**
```json
{
  "message": "Email mis à jour avec succès",
  "user": {
    "id": 1,
    "email": "newemail@example.com",
    "name": "Admin User"
  }
}
```

---

### 5. Update Password Only
- **URL**: `PUT /api/auth/update-password`
- **Auth**: ✅ Yes (Sanctum)
- **Description**: Mettre à jour uniquement le mot de passe

**Payload esperé:**
```json
{
  "current_password": "currentPassword123!",
  "password": "NewPassword123!",
  "password_confirmation": "NewPassword123!"
}
```

**Réponse (200 OK):**
```json
{
  "message": "Mot de passe mis à jour avec succès",
  "user": {
    "id": 1,
    "email": "admin@example.com",
    "name": "Admin User"
  }
}
```

---

### 6. Get Current User
- **URL**: `GET /api/user`
- **Auth**: ✅ Yes (Sanctum)
- **Description**: Récupérer les informations de l'utilisateur connecté

**Payload esperé:** Aucun (headers Auth requis)

**Réponse (200 OK):**
```json
{
  "id": 1,
  "email": "admin@example.com",
  "name": "Admin User",
  "created_at": "2025-09-10T07:09:22.000000Z",
  "updated_at": "2025-09-10T07:09:22.000000Z"
}
```

---

## Portfolio (Public)

### Expériences

#### 1. Get All Experiences (Public)
- **URL**: `GET /api/portfolio/experiences`
- **Auth**: ❌ No
- **Query Parameters**: `locale` (fr|en, default: fr)
- **Description**: Récupérer toutes les expériences actives

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Développeur Full Stack",
      "company": "Tech Company",
      "description": "Développement d'applications web...",
      "start_date": "10/01/2022",
      "end_date": "15/03/2024",
      "duration": "1 an, 5 mois et 5 jours",
      "location": "Paris, France",
      "skills": ["Laravel", "Vue.js", "MySQL"],
      "is_current": false
    }
  ]
}
```

---

#### 2. Get Experience by ID (Public)
- **URL**: `GET /api/portfolio/experiences/{id}`
- **Auth**: ❌ No
- **Query Parameters**: `locale` (fr|en, default: fr)
- **Description**: Récupérer une expérience spécifique

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title_fr": "Développeur Full Stack",
    "title_en": "Full Stack Developer",
    "title": "Développeur Full Stack",
    "company": "Tech Company",
    "description_fr": "Description en français...",
    "description_en": "Description in English...",
    "description": "Description en français...",
    "start_date": "10/01/2022",
    "end_date": "15/03/2024",
    "duration": "1 an, 5 mois et 5 jours",
    "location": "Paris, France",
    "skills": ["Laravel", "Vue.js", "MySQL"],
    "is_current": false,
    "is_active": true,
    "sort_order": 1
  }
}
```

---

### Formations (Educations)

#### 1. Get All Educations (Public)
- **URL**: `GET /api/portfolio/educations`
- **Auth**: ❌ No
- **Query Parameters**: `locale` (fr|en, default: fr)
- **Description**: Récupérer toutes les formations actives

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "degree": "Licence",
      "specialty": "Informatique",
      "institution": "Université de Paris",
      "description": "Spécialité en développement web...",
      "start_year": 2016,
      "end_year": 2019,
      "duration": "3 ans",
      "is_current": false
    }
  ]
}
```

---

#### 2. Get Education by ID (Public)
- **URL**: `GET /api/portfolio/educations/{id}`
- **Auth**: ❌ No
- **Query Parameters**: `locale` (fr|en, default: fr)
- **Description**: Récupérer une formation spécifique

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "degree_fr": "Licence",
    "degree_en": "Bachelor's Degree",
    "degree": "Licence",
    "specialty_fr": "Informatique",
    "specialty_en": "Computer Science",
    "specialty": "Informatique",
    "institution": "Université de Paris",
    "description_fr": "Description FR...",
    "description_en": "Description EN...",
    "start_year": 2016,
    "end_year": 2019,
    "duration": "3 ans",
    "is_current": false,
    "is_active": true,
    "sort_order": 1
  }
}
```

---

### Certifications

#### 1. Get All Certifications (Public)
- **URL**: `GET /api/portfolio/certifications`
- **Auth**: ❌ No
- **Query Parameters**: `locale` (fr|en, default: fr)
- **Description**: Récupérer toutes les certifications actives

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "AWS Certified Solutions Architect",
      "issuer": "Amazon",
      "type": "professional",
      "issue_date": "2023-06-15",
      "expiration_date": "2025-06-15",
      "description": "Certification cloud...",
      "credential_url": "https://aws.amazon.com/...",
      "is_active": true,
      "sort_order": 1
    }
  ]
}
```

---

#### 2. Get Certifications Grouped
- **URL**: `GET /api/portfolio/certifications/grouped`
- **Auth**: ❌ No
- **Query Parameters**: `locale` (fr|en, default: fr)
- **Description**: Récupérer les certifications groupées par type

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": {
    "professional": [
      {
        "id": 1,
        "name": "AWS Certified Solutions Architect",
        "issuer": "Amazon",
        "issue_date": "2023-06-15",
        "expiration_date": "2025-06-15"
      }
    ],
    "training": [
      {
        "id": 2,
        "name": "Advanced Laravel Course",
        "issuer": "Laracasts",
        "issue_date": "2023-09-20"
      }
    ]
  }
}
```

---

#### 3. Get Certification by ID (Public)
- **URL**: `GET /api/portfolio/certifications/{id}`
- **Auth**: ❌ No
- **Query Parameters**: `locale` (fr|en, default: fr)
- **Description**: Récupérer une certification spécifique

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "AWS Certified Solutions Architect",
    "issuer": "Amazon",
    "type": "professional",
    "issue_date": "2023-06-15",
    "expiration_date": "2025-06-15",
    "description": "Certification cloud AWS...",
    "credential_url": "https://aws.amazon.com/...",
    "is_active": true,
    "sort_order": 1
  }
}
```

---

#### 4. Get Certifications Stats
- **URL**: `GET /api/portfolio/certifications-stats`
- **Auth**: ❌ No
- **Description**: Récupérer les statistiques des certifications

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": {
    "total": 10,
    "professional": 6,
    "training": 4,
    "active": 8,
    "expired": 2
  }
}
```

---

### Langues

#### 1. Get All Languages (Public)
- **URL**: `GET /api/portfolio/languages`
- **Auth**: ❌ No
- **Query Parameters**: `locale` (fr|en, default: fr)
- **Description**: Récupérer toutes les langues actives

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Français",
      "flag": "🇫🇷",
      "level": 5,
      "formatted_level": "5/5",
      "level_text": "Natif",
      "level_color": "#27ae60",
      "level_bar_color": "#27ae60",
      "certification": "N/A",
      "description": "Langue maternelle",
      "is_native": true
    }
  ]
}
```

---

#### 2. Get Language by ID (Public)
- **URL**: `GET /api/portfolio/languages/{id}`
- **Auth**: ❌ No
- **Query Parameters**: `locale` (fr|en, default: fr)
- **Description**: Récupérer une langue spécifique

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "name_fr": "Anglais",
    "name_en": "English",
    "name": "Anglais",
    "flag": "🇬🇧",
    "level": 4,
    "formatted_level": "4/5",
    "level_text": "Fluide",
    "level_color": "#3498db",
    "level_bar_color": "#3498db",
    "certification": "TOEIC: 850/990",
    "description": "Excellent niveau...",
    "is_native": false,
    "is_active": true,
    "sort_order": 2
  }
}
```

---

#### 3. Get Languages Stats
- **URL**: `GET /api/portfolio/languages-stats`
- **Auth**: ❌ No
- **Description**: Récupérer les statistiques des langues

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": {
    "total": 4,
    "native": 1,
    "fluent": 2,
    "intermediate": 1,
    "average_level": 4.25
  }
}
```

---

### Compétences (Skills)

#### 1. Get All Skills (Public)
- **URL**: `GET /api/portfolio/skills`
- **Auth**: ❌ No
- **Query Parameters**: `locale` (fr|en, default: fr)
- **Description**: Récupérer toutes les compétences actives

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Laravel",
      "category": "Backend",
      "level": 5,
      "formatted_level": "5/5",
      "level_text": "Expert",
      "level_color": "#27ae60",
      "level_bar_color": "#27ae60",
      "description": "Framework PHP moderne...",
      "icon": "laravel",
      "color": "#FF2D20",
      "tags": ["PHP", "Framework", "Backend"],
      "is_featured": true
    }
  ]
}
```

---

#### 2. Get Skill by ID (Public)
- **URL**: `GET /api/portfolio/skills/{id}`
- **Auth**: ❌ No
- **Query Parameters**: `locale` (fr|en, default: fr)
- **Description**: Récupérer une compétence spécifique

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name_fr": "Laravel",
    "name_en": "Laravel",
    "name": "Laravel",
    "category_fr": "Backend",
    "category_en": "Backend",
    "category": "Backend",
    "level": 5,
    "formatted_level": "5/5",
    "level_text": "Expert",
    "level_color": "#27ae60",
    "level_bar_color": "#27ae60",
    "description_fr": "Framework PHP...",
    "description_en": "PHP Framework...",
    "description": "Framework PHP...",
    "icon": "laravel",
    "color": "#FF2D20",
    "tags": ["PHP", "Framework", "Backend"],
    "is_featured": true,
    "is_active": true,
    "sort_order": 1
  }
}
```

---

#### 3. Get Skills Stats
- **URL**: `GET /api/portfolio/skills-stats`
- **Auth**: ❌ No
- **Description**: Récupérer les statistiques des compétences

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": {
    "total": 25,
    "by_level": {
      "5": 8,
      "4": 12,
      "3": 5
    },
    "featured": 6,
    "categories": {
      "Backend": 10,
      "Frontend": 8,
      "DevOps": 4,
      "Tools": 3
    }
  }
}
```

---

#### 4. Get Skills Categories
- **URL**: `GET /api/portfolio/skills-categories`
- **Auth**: ❌ No
- **Query Parameters**: `locale` (fr|en, default: fr)
- **Description**: Récupérer toutes les catégories de compétences

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Backend",
      "count": 10
    },
    {
      "id": 2,
      "name": "Frontend",
      "count": 8
    },
    {
      "id": 3,
      "name": "DevOps",
      "count": 4
    }
  ]
}
```

---

### Projets

#### 1. Get All Projects (Public)
- **URL**: `GET /api/portfolio/projects`
- **Auth**: ❌ No
- **Description**: Récupérer tous les projets actifs

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "E-Commerce Platform",
      "description": "Plateforme e-commerce complète...",
      "technologies": ["Laravel", "Vue.js", "MySQL", "Stripe"],
      "status": "completed",
      "status_text": "Terminé",
      "demo_url": "https://demo.example.com",
      "github_url": "https://github.com/...",
      "image": "/storage/projects/project1.jpg",
      "start_date": "2023-01-15",
      "end_date": "2023-06-30",
      "is_featured": true,
      "duration": "5 mois et 15 jours"
    }
  ]
}
```

---

#### 2. Get Project by ID (Public)
- **URL**: `GET /api/portfolio/projects/{id}`
- **Auth**: ❌ No
- **Description**: Récupérer un projet spécifique

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "E-Commerce Platform",
    "description": "Plateforme e-commerce complète...",
    "technologies": ["Laravel", "Vue.js", "MySQL", "Stripe"],
    "status": "completed",
    "status_text": "Terminé",
    "demo_url": "https://demo.example.com",
    "github_url": "https://github.com/...",
    "image": "/storage/projects/project1.jpg",
    "start_date": "2023-01-15",
    "end_date": "2023-06-30",
    "is_featured": true,
    "duration": "5 mois et 15 jours",
    "is_active": true,
    "order": 1,
    "created_at": "2025-09-15T10:30:00Z",
    "updated_at": "2025-10-20T14:45:00Z"
  }
}
```

---

#### 3. Get Projects Stats
- **URL**: `GET /api/portfolio/projects-stats`
- **Auth**: ❌ No
- **Description**: Récupérer les statistiques des projets

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": {
    "total": 12,
    "completed": 10,
    "in_progress": 1,
    "planned": 1,
    "featured": 5,
    "technologies": ["Laravel", "Vue.js", "React", "MySQL", "Python"]
  }
}
```

---

### Contact (Public)

#### 1. Send Contact Message
- **URL**: `POST /api/portfolio/contact/send`
- **Auth**: ❌ No
- **Description**: Envoyer un message de contact

**Payload esperé:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Collaboration Request",
  "message": "I'm interested in working with you on a project..."
}
```

**Réponse (200 OK):**
```json
{
  "success": true,
  "message": "Votre message a été envoyé avec succès. Nous vous répondrons bientôt.",
  "data": {
    "id": 42,
    "sent_at": "2025-10-23 15:30:45"
  }
}
```

**Erreur (422 Unprocessable):**
```json
{
  "success": false,
  "message": "Données invalides",
  "errors": {
    "name": ["Le champ name est obligatoire."],
    "email": ["Le champ email doit être une adresse email valide."]
  }
}
```

---

### Profile (Public)

#### 1. Get Public Profile
- **URL**: `GET /api/portfolio/profile`
- **Auth**: ❌ No
- **Query Parameters**: `locale` (fr|en, default: fr)
- **Description**: Récupérer le profil public du portfolio

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "first_name": "Michel",
    "last_name": "Dupont",
    "full_name": "Michel Dupont",
    "job_title": "Développeur Full Stack",
    "tagline": "Créateur de solutions numériques innovantes",
    "bio": "Avec 8 ans d'expérience...",
    "is_active": true,
    "profile_photo": "https://example.com/storage/profiles/avatar.jpg",
    "cover_photo": "https://example.com/storage/profiles/cover.jpg",
    "email": "contact@example.com",
    "phone": "+33 6 12 34 56 78",
    "address": "Paris, France",
    "age": 32,
    "birthdate": "1992-03-15",
    "social_links": {
      "linkedin": "https://linkedin.com/in/...",
      "github": "https://github.com/...",
      "twitter": "https://twitter.com/...",
      "website": "https://example.com"
    }
  }
}
```

---

## Admin - Protected Routes

> ⚠️ **Toutes les routes suivantes nécessitent l'authentification Sanctum**

### Expériences (Admin)

#### 1. Get All Experiences (Admin)
- **URL**: `GET /api/admin/experiences`
- **Auth**: ✅ Yes
- **Query Parameters**: `active_only` (true|false)
- **Description**: Récupérer toutes les expériences avec filtres

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title_fr": "Développeur Full Stack",
      "title_en": "Full Stack Developer",
      "company": "Tech Company",
      "description_fr": "...",
      "description_en": "...",
      "start_date": "2022-01-10",
      "end_date": "2024-03-15",
      "is_current": false,
      "location": "Paris, France",
      "skills": ["Laravel", "Vue.js", "MySQL"],
      "sort_order": 1,
      "is_active": true,
      "created_at": "2025-09-10T10:30:00Z",
      "updated_at": "2025-10-20T14:45:00Z"
    }
  ]
}
```

---

#### 2. Create Experience
- **URL**: `POST /api/admin/experiences`
- **Auth**: ✅ Yes
- **Description**: Créer une nouvelle expérience

**Payload esperé:**
```json
{
  "title_fr": "Développeur Full Stack",
  "title_en": "Full Stack Developer",
  "company": "Tech Company",
  "description_fr": "Description en français...",
  "description_en": "Description in English...",
  "start_date": "2022-01-10",
  "end_date": "2024-03-15",
  "is_current": false,
  "location": "Paris, France",
  "skills": ["Laravel", "Vue.js", "MySQL"],
  "sort_order": 1,
  "is_active": true
}
```

**Réponse (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title_fr": "Développeur Full Stack",
    "title_en": "Full Stack Developer",
    "company": "Tech Company",
    "description_fr": "Description en français...",
    "description_en": "Description in English...",
    "start_date": "2022-01-10",
    "end_date": "2024-03-15",
    "is_current": false,
    "location": "Paris, France",
    "skills": ["Laravel", "Vue.js", "MySQL"],
    "sort_order": 1,
    "is_active": true,
    "created_at": "2025-10-23T15:30:00Z"
  }
}
```

---

#### 3. Update Experience
- **URL**: `PUT /api/admin/experiences/{id}`
- **Auth**: ✅ Yes
- **Description**: Mettre à jour une expérience

**Payload esperé:** Même que Create (champs optionnels)

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title_fr": "Développeur Full Stack Senior",
    "title_en": "Senior Full Stack Developer",
    "company": "Tech Company",
    "updated_at": "2025-10-23T16:00:00Z"
  }
}
```

---

#### 4. Get Experience by ID
- **URL**: `GET /api/admin/experiences/{id}`
- **Auth**: ✅ Yes
- **Description**: Récupérer une expérience spécifique

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title_fr": "Développeur Full Stack",
    "title_en": "Full Stack Developer",
    "company": "Tech Company",
    "description_fr": "...",
    "description_en": "...",
    "start_date": "2022-01-10",
    "end_date": "2024-03-15",
    "is_current": false,
    "location": "Paris, France",
    "skills": ["Laravel", "Vue.js", "MySQL"],
    "sort_order": 1,
    "is_active": true
  }
}
```

---

#### 5. Delete Experience
- **URL**: `DELETE /api/admin/experiences/{id}`
- **Auth**: ✅ Yes
- **Description**: Supprimer une expérience

**Réponse (200 OK):**
```json
{
  "success": true,
  "message": "Expérience supprimée avec succès"
}
```

---

#### 6. Toggle Experience Status
- **URL**: `PATCH /api/admin/experiences/{id}/toggle-status`
- **Auth**: ✅ Yes
- **Description**: Activer/désactiver une expérience

**Payload esperé:** Aucun

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "is_active": false,
    "message": "Statut de l'expérience mis à jour"
  }
}
```

---

#### 7. Update Experiences Order
- **URL**: `PUT /api/admin/experiences/update-order`
- **Auth**: ✅ Yes
- **Description**: Réorganiser l'ordre des expériences

**Payload esperé:**
```json
{
  "experiences": [
    { "id": 3, "sort_order": 1 },
    { "id": 1, "sort_order": 2 },
    { "id": 2, "sort_order": 3 }
  ]
}
```

**Réponse (200 OK):**
```json
{
  "success": true,
  "message": "Ordre des expériences mis à jour"
}
```

---

### Formations (Admin)

Même structure que les expériences avec les endpoints:
- `GET /api/admin/educations`
- `POST /api/admin/educations`
- `PUT /api/admin/educations/{id}`
- `GET /api/admin/educations/{id}`
- `DELETE /api/admin/educations/{id}`
- `PATCH /api/admin/educations/{id}/toggle-status`
- `PUT /api/admin/educations/update-order`

---

### Certifications (Admin)

#### 1. Get All Certifications (Admin)
- **URL**: `GET /api/admin/certifications`
- **Auth**: ✅ Yes
- **Query Parameters**: `type` (professional|training), `active_only`, `valid_only`

---

#### 2. Create Certification
- **URL**: `POST /api/admin/certifications`
- **Auth**: ✅ Yes

**Payload esperé:**
```json
{
  "name": "AWS Certified Solutions Architect",
  "issuer": "Amazon",
  "type": "professional",
  "issue_date": "2023-06-15",
  "expiration_date": "2025-06-15",
  "description": "Cloud architecture certification...",
  "credential_url": "https://aws.amazon.com/...",
  "sort_order": 1,
  "is_active": true
}
```

---

#### 3. Get Certification by ID
- **URL**: `GET /api/admin/certifications/{id}`
- **Auth**: ✅ Yes

---

#### 4. Update Certification
- **URL**: `PUT /api/admin/certifications/{id}`
- **Auth**: ✅ Yes

---

#### 5. Delete Certification
- **URL**: `DELETE /api/admin/certifications/{id}`
- **Auth**: ✅ Yes

---

#### 6. Toggle Certification Status
- **URL**: `PATCH /api/admin/certifications/{id}/toggle-status`
- **Auth**: ✅ Yes

---

#### 7. Get Professional Certifications
- **URL**: `GET /api/admin/certifications/professional/all`
- **Auth**: ✅ Yes

---

#### 8. Get Training Certifications
- **URL**: `GET /api/admin/certifications/training/all`
- **Auth**: ✅ Yes

---

#### 9. Get Certification Types
- **URL**: `GET /api/admin/certifications/types/list`
- **Auth**: ✅ Yes

---

#### 10. Get Certifications Stats
- **URL**: `GET /api/admin/certifications/stats`
- **Auth**: ✅ Yes

---

#### 11. Update Certifications Order
- **URL**: `POST /api/admin/certifications/update-order`
- **Auth**: ✅ Yes

---

### Langues (Admin)

Endpoints similaires aux certifications:
- `GET /api/admin/languages`
- `POST /api/admin/languages`
- `PUT /api/admin/languages/{id}`
- `GET /api/admin/languages/{id}`
- `DELETE /api/admin/languages/{id}`
- `PATCH /api/admin/languages/{id}/toggle-status`
- `PUT /api/admin/languages/update-order`
- `GET /api/admin/languages/stats`

**Payload esperé (Create/Update):**
```json
{
  "name_fr": "Anglais",
  "name_en": "English",
  "flag": "🇬🇧",
  "level": 4,
  "certification": "TOEIC: 850/990",
  "description_fr": "Description en français...",
  "description_en": "Description in English...",
  "is_native": false,
  "sort_order": 2,
  "is_active": true
}
```

---

### Compétences (Admin)

Endpoints similaires avec le prefix `/api/admin/skills`:
- `GET /api/admin/skills`
- `POST /api/admin/skills`
- `PUT /api/admin/skills/{id}`
- `GET /api/admin/skills/{id}`
- `DELETE /api/admin/skills/{id}`
- `PATCH /api/admin/skills/{id}/toggle-status`
- `PATCH /api/admin/skills/{id}/toggle-featured` (pour marquer comme en avant)
- `PUT /api/admin/skills/update-order`
- `GET /api/admin/skills/stats`
- `GET /api/admin/skills/categories`

**Payload esperé (Create/Update):**
```json
{
  "name_fr": "Laravel",
  "name_en": "Laravel",
  "category_fr": "Backend",
  "category_en": "Backend",
  "level": 5,
  "description_fr": "Framework PHP moderne...",
  "description_en": "Modern PHP Framework...",
  "icon": "laravel",
  "color": "#FF2D20",
  "tags": ["PHP", "Framework", "Backend"],
  "is_featured": true,
  "sort_order": 1,
  "is_active": true
}
```

---

### Projets (Admin)

Endpoints similaires avec le prefix `/api/admin/projects`:
- `GET /api/admin/projects`
- `POST /api/admin/projects`
- `PUT /api/admin/projects/{id}`
- `GET /api/admin/projects/{id}`
- `DELETE /api/admin/projects/{id}`
- `PATCH /api/admin/projects/{id}/toggle-status`
- `PATCH /api/admin/projects/{id}/toggle-featured`
- `PUT /api/admin/projects/update-order`
- `GET /api/admin/projects/stats`

**Payload esperé (Create/Update):**
```json
{
  "title": "E-Commerce Platform",
  "description": "Plateforme e-commerce complète...",
  "technologies": ["Laravel", "Vue.js", "MySQL", "Stripe"],
  "status": "completed",
  "demo_url": "https://demo.example.com",
  "github_url": "https://github.com/...",
  "image": "/storage/projects/project1.jpg",
  "start_date": "2023-01-15",
  "end_date": "2023-06-30",
  "is_featured": true,
  "order": 1,
  "is_active": true
}
```

---

### Messages de Contact (Admin)

#### 1. Get All Contact Messages
- **URL**: `GET /api/admin/contacts`
- **Auth**: ✅ Yes
- **Query Parameters**: `unread_only`
- **Description**: Récupérer tous les messages de contact

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "subject": "Collaboration Request",
      "message": "I'm interested in working with you...",
      "is_read": false,
      "created_at": "2025-10-23T14:30:00Z"
    }
  ]
}
```

---

#### 2. Mark Contact as Read
- **URL**: `PATCH /api/admin/contacts/{id}/mark-read`
- **Auth**: ✅ Yes
- **Description**: Marquer un message comme lu

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "is_read": true,
    "updated_at": "2025-10-23T16:00:00Z"
  }
}
```

---

### Profil (Admin)

#### 1. Get Admin Profile
- **URL**: `GET /api/admin/profile`
- **Auth**: ✅ Yes
- **Description**: Récupérer le profil avec toutes les données

---

#### 2. Create/Update Profile
- **URL**: `POST /api/admin/profile` (create) ou `PUT /api/admin/profile/{id}` (update)
- **Auth**: ✅ Yes
- **Description**: Créer ou mettre à jour le profil

**Payload esperé:**
```json
{
  "first_name": "Michel",
  "last_name": "Dupont",
  "email": "contact@example.com",
  "phone": "+33 6 12 34 56 78",
  "address": "Paris, France",
  "birthdate": "1992-03-15",
  "job_title_fr": "Développeur Full Stack",
  "job_title_en": "Full Stack Developer",
  "tagline_fr": "Créateur de solutions numériques innovantes",
  "tagline_en": "Creator of innovative digital solutions",
  "bio_fr": "Avec 8 ans d'expérience...",
  "bio_en": "With 8 years of experience...",
  "linkedin_url": "https://linkedin.com/in/...",
  "github_url": "https://github.com/...",
  "twitter_url": "https://twitter.com/...",
  "website_url": "https://example.com",
  "show_email": true,
  "show_phone": true,
  "show_address": true,
  "show_age": true,
  "is_active": true
}
```

---

#### 3. Get Profile Stats
- **URL**: `GET /api/admin/profile/stats`
- **Auth**: ✅ Yes

**Réponse (200 OK):**
```json
{
  "success": true,
  "data": {
    "total_experiences": 5,
    "total_educations": 3,
    "total_certifications": 10,
    "total_languages": 4,
    "total_skills": 25,
    "total_projects": 12,
    "total_messages": 42,
    "unread_messages": 3
  }
}
```

---

#### 4. Delete Profile Photo
- **URL**: `DELETE /api/admin/profile/{id}/profile-photo`
- **Auth**: ✅ Yes

---

#### 5. Delete Cover Photo
- **URL**: `DELETE /api/admin/profile/{id}/cover-photo`
- **Auth**: ✅ Yes

---

#### 6. Toggle Profile Status
- **URL**: `PATCH /api/admin/profile/{id}/toggle-status`
- **Auth**: ✅ Yes

---

## Codes de Réponse HTTP

| Code | Description |
|------|-------------|
| **200** | OK - Requête réussie |
| **201** | Created - Ressource créée avec succès |
| **204** | No Content - Suppression réussie |
| **400** | Bad Request - Requête mal formée |
| **401** | Unauthorized - Authentification requise ou invalide |
| **403** | Forbidden - Accès refusé |
| **404** | Not Found - Ressource non trouvée |
| **422** | Unprocessable Entity - Validation échouée |
| **500** | Internal Server Error - Erreur serveur |

---

## Headers requis

Pour les requêtes authentifiées, incluez le header:
```
Authorization: Bearer {token}
Accept: application/json
Content-Type: application/json
```

---

## Pagination et Filtrage

### Query Parameters communs:
- `locale`: `fr` ou `en` (défaut: `fr`)
- `active_only`: `true` ou `false` - Filtre les éléments actifs
- `featured_only`: `true` ou `false` - Filtre les éléments en avant
- `page`: Numéro de page (si applicable)
- `per_page`: Items par page (si applicable)

---

## Notes importantes

1. **Authentification**: Utilisez Sanctum pour l'authentification (token-based)
2. **CORS**: Le backend est configuré pour accepter les requêtes CORS du frontend
3. **Validation**: Tous les payloads sont validés côté serveur
4. **Langues**: Par défaut `fr`, utilisez `locale=en` pour l'anglais
5. **Dates**: Format ISO 8601 (`YYYY-MM-DD`)
6. **Timestamps**: Format ISO 8601 avec timezone UTC (`YYYY-MM-DDTHH:MM:SSZ`)
