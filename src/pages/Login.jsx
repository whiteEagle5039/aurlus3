import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/admin');
    } catch (err) {
      setError(err?.message || 'Identifiants incorrects.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="bg-canvas">
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
      </div>
      <div className="bg-grid" />

      <div className="login-box card">
        <div className="login-logo">
          <span style={{ color: 'var(--accent)' }}>&lt;</span>
          Aurlus
          <span style={{ color: 'var(--accent)' }}>/&gt;</span>
        </div>
        <h1 className="login-title">Espace Admin</h1>
        <p className="login-sub">Connectez-vous pour gérer votre portfolio</p>

        {error && (
          <div className="login-error">
            <i className="fas fa-exclamation-circle" /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              className="form-input"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="admin@exemple.com"
              required
              autoFocus
            />
          </div>
          <div className="form-group">
            <label className="form-label">Mot de passe</label>
            <input
              className="form-input"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}>
            {loading ? (
              <><div className="loader-ring" style={{ width: 16, height: 16, borderWidth: 2 }} /> Connexion...</>
            ) : (
              <><i className="fas fa-sign-in-alt" /> Se connecter</>
            )}
          </button>
        </form>

        <Link to="/" className="login-back">
          <i className="fas fa-arrow-left" /> Retour au portfolio
        </Link>
      </div>
    </div>
  );
}
