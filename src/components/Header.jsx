import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useSecurity } from '../context/SecurityContext';
import { 
  HeartPulse, Lock, Unlock, Eye, Globe, Settings, Type, Sparkles
} from 'lucide-react';

const Header = ({ activeTab, setActiveTab }) => {
  const { lang, setLang, t } = useLanguage();
  const { isUnlocked, lockVault } = useSecurity();
  const [showA11y, setShowA11y] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [fontScale, setFontScale] = useState(1);

  // Toggle contrast theme
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  // Adjust font scale slider
  const handleFontChange = (e) => {
    const val = parseFloat(e.target.value);
    setFontScale(val);
    document.documentElement.style.setProperty('--font-scale', val.toString());
  };

  return (
    <header className="fade-in">
      <div className="navbar">
        <div className="logo-section">
          <div className="brand-mark">
            <HeartPulse size={20} fill="currentColor" stroke="none" />
          </div>
          <div className="brand-copy">
            <span className="brand-name">Zenher</span>
            <span className="brand-subtitle">Private women's wellness suite</span>
          </div>
        </div>

        <div className="acc-panel">
          {/* Cryptographic Vault Status Indicator */}
          <div 
            className="security-status-bar" 
            style={{ cursor: isUnlocked ? 'pointer' : 'default', background: isUnlocked ? 'rgba(13, 148, 136, 0.1)' : 'rgba(239, 68, 68, 0.1)', color: isUnlocked ? 'var(--primary-light)' : '#ef4444' }}
            onClick={() => { if (isUnlocked) lockVault(); }}
            title={isUnlocked ? "Click to lock and encrypt all health memory logs" : "PIN required to unlock"}
          >
            {isUnlocked ? (
              <>
                <Unlock size={14} />
                <span>{t('vaultUnlocked')}</span>
              </>
            ) : (
              <>
                <Lock size={14} />
                <span style={{ fontWeight: 700 }}>{t('vaultLocked')}</span>
              </>
            )}
          </div>

          {/* Language Switcher */}
          <div className="a11y-control">
            <Globe size={16} style={{ color: 'var(--text-secondary)' }} />
            <select 
              value={lang} 
              onChange={(e) => setLang(e.target.value)}
              className="lang-select"
              aria-label="Select Language"
              id="langSelect"
            >
              <option value="en">EN</option>
              <option value="es">ES</option>
              <option value="hi">HI</option>
              <option value="fr">FR</option>
            </select>
          </div>

          {/* Accessibility Panel Toggle */}
          <button 
            className="btn btn-secondary" 
            style={{ padding: '8px 12px', display: 'flex', gap: '6px' }}
            onClick={() => setShowA11y(!showA11y)}
            aria-label="Toggle Accessibility Menu"
            id="a11yMenuBtn"
          >
            <Sparkles size={16} />
            <span>{t('accessibility')}</span>
          </button>
        </div>
      </div>

      {/* Accessibility Drawer (DPIIT Compliance Panel) */}
      {showA11y && (
        <div className="a11y-bar fade-in" id="accessibilityPanel">
          <div className="a11y-control">
            <Eye size={16} />
            <button className="btn btn-secondary" style={{ padding: '6px 12px' }} onClick={toggleTheme} id="themeToggleBtn">
              {t('contrast')}: {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
            </button>
          </div>
          
          <div className="a11y-control">
            <Type size={16} />
            <label htmlFor="fontSizeSlider" style={{ fontWeight: 600 }}>{t('fontSize')}: {Math.round(fontScale * 100)}%</label>
            <input 
              type="range" 
              id="fontSizeSlider"
              min="0.85" 
              max="1.3" 
              step="0.05" 
              value={fontScale} 
              onChange={handleFontChange}
              className="slider"
            />
          </div>
        </div>
      )}

      {/* Main Navigation Links */}
      {isUnlocked && (
        <nav className="nav-links" aria-label="Main Navigation">
          <button 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
            id="navTabDashboard"
          >
            {t('dashboard')}
          </button>
          <button 
            className={`nav-item ${activeTab === 'triage' ? 'active' : ''}`}
            onClick={() => setActiveTab('triage')}
            id="navTabTriage"
          >
            {t('triage')}
          </button>
          <button 
            className={`nav-item ${activeTab === 'telehealth' ? 'active' : ''}`}
            onClick={() => setActiveTab('telehealth')}
            id="navTabTelehealth"
          >
            {t('telehealth')}
          </button>
          <button 
            className={`nav-item ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
            id="navTabChat"
          >
            {t('chat')}
          </button>
          <button 
            className={`nav-item ${activeTab === 'forum' ? 'active' : ''}`}
            onClick={() => setActiveTab('forum')}
            id="navTabForum"
          >
            {t('forum')}
          </button>
          <button 
            className={`nav-item ${activeTab === 'marketplace' ? 'active' : ''}`}
            onClick={() => setActiveTab('marketplace')}
            id="navTabMarketplace"
          >
            {t('marketplace')}
          </button>
        </nav>
      )}
    </header>
  );
};

export default Header;
