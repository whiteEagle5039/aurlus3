import { useFetch } from '../hooks/useFetch';
import { portfolioApi } from '../services/api';
import { useLang } from '../context/LangContext';
import BackButton from './BackButton';
import './About.css';

export default function About() {
  const { locale } = useLang();
  const { data } = useFetch(() => portfolioApi.getProfile(locale), [locale]);
  const profile = data?.data;

  const t = {
    fr: {
      tag: 'À propos',
      title: 'Qui suis-je ?',
      email: 'Email',
      phone: 'Téléphone',
      location: 'Localisation',
      age: 'Âge',
      ans: 'ans',
      downloadCV: 'Télécharger CV',
    },
    en: {
      tag: 'About',
      title: 'Who am I?',
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
      age: 'Age',
      ans: 'years old',
      downloadCV: 'Download CV',
    },
  }[locale];

  return (
    <section id="about" className="section">
      <BackButton />
      <div className="container">
        <div className="section-header">
          <div className="section-tag">{t.tag}</div>
          <h2 className="section-title">{t.title}</h2>
        </div>

        <div className="about__grid">
          {/* Cover + Photo */}
          <div className="about__photo-col">
            <div className="about__cover">
              {profile?.cover_photo && (
                <img src={profile.cover_photo} alt="Cover" className="about__cover-img" />
              )}
              <div className="about__cover-overlay" />
            </div>
            {profile?.profile_photo && (
              <img src={profile.profile_photo} alt={profile.full_name} className="about__avatar" />
            )}
          </div>

          {/* Info */}
          <div className="about__info">
            {profile?.bio && (
              <p className="about__bio">{profile.bio}</p>
            )}

            <div className="about__details">
              {profile?.email && profile?.show_email !== false && (
                <div className="about__detail">
                  <i className="fas fa-envelope" />
                  <div>
                    <span className="about__detail-label">{t.email}</span>
                    <span className="about__detail-value">{profile.email}</span>
                  </div>
                </div>
              )}
              {profile?.phone && profile?.show_phone !== false && (
                <div className="about__detail">
                  <i className="fas fa-phone" />
                  <div>
                    <span className="about__detail-label">{t.phone}</span>
                    <span className="about__detail-value">{profile.phone}</span>
                  </div>
                </div>
              )}
              {profile?.address && profile?.show_address !== false && (
                <div className="about__detail">
                  <i className="fas fa-map-marker-alt" />
                  <div>
                    <span className="about__detail-label">{t.location}</span>
                    <span className="about__detail-value">{profile.address}</span>
                  </div>
                </div>
              )}
              {profile?.age && profile?.show_age !== false && (
                <div className="about__detail">
                  <i className="fas fa-birthday-cake" />
                  <div>
                    <span className="about__detail-label">{t.age}</span>
                    <span className="about__detail-value">{profile.age} {t.ans}</span>
                  </div>
                </div>
              )}
            </div>

            {profile?.social_links && (
              <div className="about__actions">
                <a href="#contact" className="btn btn-primary">
                  <i className="fas fa-paper-plane" />
                  {locale === 'fr' ? 'Me contacter' : 'Contact me'}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
