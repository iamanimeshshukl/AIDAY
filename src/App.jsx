import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { SecurityProvider, useSecurity } from './context/SecurityContext';
import { UserProvider, useUser } from './context/UserContext';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import SymptomChecker from './components/SymptomChecker';
import Telehealth from './components/Telehealth';
import EncryptedChat from './components/EncryptedChat';
import CommunityForum from './components/CommunityForum';
import Marketplace from './components/Marketplace';
import { ShieldAlert, Unlock, Activity, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';

const MainAppContent = () => {
  const { t } = useLanguage();
  const { isUnlocked, unlockVault, setupPin, securityLog } = useSecurity();
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // PIN Keypad local state
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [isInitializing, setIsInitializing] = useState(false); // PIN Setup state

  const handleKeypadPress = (val) => {
    if (pin.length < 4) {
      setPin(prev => prev + val);
    }
  };

  const handleBackspace = () => {
    setPin(prev => prev.slice(0, -1));
  };

  const handleClear = () => {
    setPin('');
    setPinError('');
  };

  const handleUnlockSubmit = () => {
    if (pin.length !== 4) {
      setPinError("PIN must be 4 digits");
      return;
    }

    if (isInitializing) {
      setupPin(pin);
      setPin('');
    } else {
      const success = unlockVault(pin);
      if (success) {
        setPin('');
        setPinError('');
      } else {
        setPinError(t('pinIncorrect'));
        setPin('');
      }
    }
  };

  if (!isUnlocked) {
    const hasSavedPin = !!localStorage.getItem('aura_vault_pin');
    return (
      <div className="vault-overlay">
        <div className="glass-card vault-card fade-in" style={{ border: '2px solid var(--primary)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{ 
              width: '64px', 
              height: '64px', 
              borderRadius: '50%', 
              background: 'rgba(13, 148, 136, 0.1)', 
              color: 'var(--primary-light)', 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center',
              boxShadow: 'inset 0 0 12px rgba(13, 148, 136, 0.2)'
            }}>
              <ShieldAlert size={36} />
            </div>
            <span className="hero-eyebrow" style={{ margin: 0 }}>Zenher</span>
            <h2>{t('vaultLocked')}</h2>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
              {isInitializing ? "Initialize a secure 4-digit PIN for your local-first vault:" : t('enterPin')}
            </p>
          </div>

          {/* Decryption status dot feed */}
          <div style={{ margin: '24px 0 12px' }}>
            {[0, 1, 2, 3].map((idx) => (
              <span 
                key={idx} 
                className={`pin-dot ${pin.length > idx ? 'active' : ''}`}
              />
            ))}
          </div>

          {pinError && (
            <p style={{ color: '#ef4444', fontSize: '12px', fontWeight: 600, margin: '8px 0' }}>
              {pinError}
            </p>
          )}

          {/* Keypad numbers */}
          <div className="pin-grid">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <button 
                key={num} 
                type="button" 
                className="pin-btn"
                onClick={() => handleKeypadPress(num.toString())}
                id={`pinKeyBtn_${num}`}
              >
                {num}
              </button>
            ))}
            <button 
              type="button" 
              className="pin-btn" 
              style={{ fontSize: '12px', background: 'transparent' }} 
              onClick={handleClear}
              id="pinKeyBtn_clear"
            >
              CLR
            </button>
            <button 
              type="button" 
              className="pin-btn" 
              onClick={() => handleKeypadPress('0')}
              id={`pinKeyBtn_0`}
            >
              0
            </button>
            <button 
              type="button" 
              className="pin-btn" 
              style={{ fontSize: '12px', background: 'transparent' }} 
              onClick={handleBackspace}
              id="pinKeyBtn_back"
            >
              DEL
            </button>
          </div>

          <button 
            type="button" 
            className="btn btn-primary" 
            style={{ width: '100%', justifyContent: 'center', marginTop: '24px' }}
            onClick={handleUnlockSubmit}
            id="pinKeySubmitBtn"
          >
            <Unlock size={16} />
            <span>{isInitializing ? "Setup and Unlock" : "Decrypt & Access"}</span>
          </button>

          {/* Toggle PIN mode */}
          <div style={{ marginTop: '20px', borderTop: '1px solid var(--card-border)', paddingTop: '16px', fontSize: '12px' }}>
            {hasSavedPin ? (
              <p style={{ color: 'var(--text-muted)' }}>
                Demo hint: default unlock PIN is <strong style={{ color: 'var(--text-primary)' }}>1234</strong>
              </p>
            ) : (
              <button 
                className="btn btn-secondary" 
                style={{ width: '100%', fontSize: '11px', padding: '6px' }}
                onClick={() => setIsInitializing(!isInitializing)}
                id="togglePinInitBtn"
              >
                {isInitializing ? "Use Default 1234 PIN" : "Setup Custom Secure PIN"}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Header controls accessibility and tab layout */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      <section className="hero-banner fade-in">
        <div className="hero-copy">
          <span className="hero-eyebrow">Zenher wellness suite</span>
          <h1>Professional cycle care with a calm, focused interface.</h1>
          <p>
            Track symptoms, talk to clinicians, protect private chats, and shop curated essentials from one responsive workspace.
          </p>

          <div className="hero-actions">
            <button className="btn btn-primary" type="button" onClick={() => setActiveTab('dashboard')}>
              <Sparkles size={16} />
              <span>Explore Zenher</span>
              <ArrowRight size={16} />
            </button>

            <div className="hero-trust-row">
              <div className="hero-trust-item">
                <ShieldCheck size={16} />
                <span>Private by design</span>
              </div>
              <div className="hero-trust-item">
                <Activity size={16} />
                <span>Responsive on every screen</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">
            <img
              src="https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=80"
              alt="Elegant wellness setup with skincare and feminine care products"
              loading="lazy"
            />
          </div>
        </div>
      </section>
      
      {/* Dynamic Navigation views */}
      <main className="app-main">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'triage' && <SymptomChecker />}
        {activeTab === 'telehealth' && <Telehealth />}
        {activeTab === 'chat' && <EncryptedChat />}
        {activeTab === 'forum' && <CommunityForum />}
        {activeTab === 'marketplace' && <Marketplace />}
      </main>

      {/* Dev Cryptographic Security Audit Log Footer */}
      <footer className="app-footer">
        <div>
          <p>© 2026 Zenher. Private wellness workspace with local-first data handling.</p>
          <p style={{ marginTop: '4px', fontSize: '11px' }}>Designed for secure care across mobile, laptop, and wide displays.</p>
        </div>
        
        <div className="footer-audit-panel">
          <p className="footer-audit-title">
            <Activity size={10} />
            Live Security Notes
          </p>
          <div className="footer-audit-log">
            {securityLog.map((log, i) => (
              <div key={i} className="footer-audit-row">
                [{log.timestamp}] {log.event}
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

const App = () => {
  return (
    <SecurityProvider>
      <LanguageProvider>
        <UserProvider>
          <MainAppContent />
        </UserProvider>
      </LanguageProvider>
    </SecurityProvider>
  );
};

export default App;
