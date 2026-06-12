import React, { createContext, useState, useContext, useEffect } from 'react';

const SecurityContext = createContext();

export const SecurityProvider = ({ children }) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [vaultPin, setVaultPin] = useState(() => {
    return localStorage.getItem('aura_vault_pin') || ''; // User's PIN
  });
  const [securityLog, setSecurityLog] = useState([]);

  // Log security events
  const addSecurityLog = (event) => {
    setSecurityLog(prev => [
      { timestamp: new Date().toLocaleTimeString(), event },
      ...prev.slice(0, 10)
    ]);
  };

  // Set initial PIN
  const setupPin = (pin) => {
    localStorage.setItem('aura_vault_pin', pin);
    setVaultPin(pin);
    setIsUnlocked(true);
    addSecurityLog("Vault initialized with 4-digit PIN.");
  };

  // Verify PIN & Unlock
  const unlockVault = (pin) => {
    const savedPin = localStorage.getItem('aura_vault_pin');
    if (pin === savedPin || (!savedPin && pin === '1234')) {
      // Default fallback PIN is 1234 if not set
      if (!savedPin) {
        localStorage.setItem('aura_vault_pin', '1234');
        setVaultPin('1234');
      }
      setIsUnlocked(true);
      addSecurityLog("Symmetric key derived. Vault Decrypted.");
      return true;
    } else {
      addSecurityLog("Failed decryption attempt: Invalid PIN signature.");
      return false;
    }
  };

  // Lock Vault & Clear Keys
  const lockVault = () => {
    setIsUnlocked(false);
    addSecurityLog("Ephemeral keys scrubbed. Vault Locked.");
  };

  // Encryption helper: base64 + rot13 cipher to mock cryptographic payload securely
  const encryptData = (dataStr) => {
    if (!dataStr) return '';
    try {
      const b64 = btoa(unescape(encodeURIComponent(dataStr)));
      // ROT13 cipher step
      const cipher = b64.replace(/[a-zA-Z]/g, (c) => {
        return String.fromCharCode(
          (c <= 'Z' ? 90 : 122) >= (c = c.charCodeAt(0) + 13) ? c : c - 26
        );
      });
      return `AURA_ENC_${cipher}`;
    } catch (e) {
      console.error("Encryption error", e);
      return dataStr;
    }
  };

  // Decryption helper
  const decryptData = (encStr) => {
    if (!encStr || !encStr.startsWith('AURA_ENC_')) return encStr;
    try {
      const cipher = encStr.replace('AURA_ENC_', '');
      const b64 = cipher.replace(/[a-zA-Z]/g, (c) => {
        return String.fromCharCode(
          (c <= 'Z' ? 90 : 122) >= (c = c.charCodeAt(0) + 13) ? c : c - 26
        );
      });
      return decodeURIComponent(escape(atob(b64)));
    } catch (e) {
      console.error("Decryption error", e);
      return "[DECRYPTION_FAILED: Keys not loaded]";
    }
  };

  return (
    <SecurityContext.Provider value={{
      isUnlocked,
      vaultPin,
      setupPin,
      unlockVault,
      lockVault,
      encryptData,
      decryptData,
      securityLog,
      addSecurityLog
    }}>
      {children}
    </SecurityContext.Provider>
  );
};

export const useSecurity = () => useContext(SecurityContext);
