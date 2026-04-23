import { useNavigation } from '../context/NavigationContext';
import { useLang } from '../context/LangContext';

export default function BackButton() {
  const { goHome } = useNavigation();
  const { locale } = useLang();

  return (
    <button
      onClick={goHome}
      style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        padding: '10px 20px',
        backgroundColor: '#f0f0f0',
        border: '1px solid #ddd',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '500',
        zIndex: 100,
        transition: 'all 0.25s ease',
      }}
      onMouseEnter={(e) => {
        e.target.style.backgroundColor = '#e0e0e0';
        e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
      }}
      onMouseLeave={(e) => {
        e.target.style.backgroundColor = '#f0f0f0';
        e.target.style.boxShadow = 'none';
      }}
    >
      ← {locale === 'fr' ? 'Retour' : 'Back'}
    </button>
  );
}
