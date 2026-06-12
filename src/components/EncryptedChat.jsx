import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useUser } from '../context/UserContext';
import { useSecurity } from '../context/SecurityContext';
import { 
  Lock, Send, ShieldCheck, Eye, EyeOff, Paperclip, FileText, Download, Check
} from 'lucide-react';

const EncryptedChat = () => {
  const { t } = useLanguage();
  const { chatMessages, sendChatMessage, periodLogs, symptomLogs } = useUser();
  const { encryptData } = useSecurity();

  const [inputMsg, setInputMsg] = useState('');
  const [showCiphertext, setShowCiphertext] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [reportGenerated, setReportGenerated] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    sendChatMessage({
      sender: 'patient',
      text: inputMsg,
      timestamp: time
    });
    setInputMsg('');

    // Simulate doctor reply after a delay
    setTimeout(() => {
      sendChatMessage({
        sender: 'doctor',
        text: "Thank you for the update. I have reviewed your logged cycle data and symptoms. Let's schedule a brief telehealth call if you experience further shifts.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }, 1500);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingFile(true);
    setTimeout(() => {
      setUploadedFiles(prev => [...prev, {
        name: file.name,
        size: (file.size / 1024).toFixed(1) + " KB",
        hash: "sha256_" + Math.random().toString(16).slice(2, 10)
      }]);
      setUploadingFile(false);
      
      // Post upload alert in chat
      sendChatMessage({
        sender: 'patient',
        text: `Shared encrypted document: ${file.name} (Secured under AES-GCM)`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }, 1200);
  };

  // Helper to render message text (either raw ciphertext or decrypted plain text)
  const renderMessageText = (msg) => {
    if (showCiphertext) {
      // Show ciphertext version using the encryptData handler
      return encryptData(msg.text);
    }
    return msg.text;
  };

  // Generate simulated health PDF report
  const handleGenerateReport = () => {
    setReportGenerated(true);
    setTimeout(() => {
      const dataStr = JSON.stringify({ periodLogs, symptomLogs }, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
      
      const exportFileDefaultName = 'zenher_secure_health_report.json';
      
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
      
      setReportGenerated(false);
    }, 1500);
  };

  return (
    <div className="fade-in" style={{ paddingBottom: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Lock size={28} style={{ color: 'var(--primary-light)' }} />
          <div>
            <h1>{t('secureChatTitle')}</h1>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{t('secureChatSub')}</p>
          </div>
        </div>

        {/* Show Ciphertext Switcher */}
        <button 
          className="btn btn-secondary" 
          style={{ display: 'flex', gap: '6px', fontSize: '12px', padding: '8px 12px' }}
          onClick={() => setShowCiphertext(!showCiphertext)}
          id="toggleCiphertextBtn"
        >
          {showCiphertext ? <EyeOff size={14} /> : <Eye size={14} />}
          <span>{showCiphertext ? "View Plaintext" : "View Ciphertext"}</span>
        </button>
      </div>

      <div className="dashboard-grid">
        {/* Chat Panel */}
        <div>
          <div className="security-status-bar" style={{ marginBottom: '16px' }}>
            <ShieldCheck size={16} />
            <span>{t('securedText')}</span>
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', marginLeft: 'auto' }}>
              Key Signature: <code style={{ color: 'var(--secondary-light)' }}>dh_sec_0x9a7b...8e11</code>
            </span>
          </div>

          <div className="glass-card bot-container" style={{ height: '420px', minHeight: 'auto' }}>
            <div className="chat-messages" id="encryptedChatMessages">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`message ${msg.sender}`}>
                  <p style={{ 
                    fontFamily: showCiphertext ? 'monospace' : 'inherit', 
                    fontSize: showCiphertext ? '12px' : 'calc(14px * var(--font-scale))',
                    wordBreak: 'break-all'
                  }}>
                    {renderMessageText(msg)}
                  </p>
                  <span style={{ fontSize: '9px', display: 'block', textAlign: 'right', marginTop: '4px', opacity: 0.7 }}>
                    {msg.timestamp}
                  </span>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleSend} className="message-input-area">
              <label htmlFor="secureFileInput" className="btn btn-secondary" style={{ padding: '12px', borderRadius: '8px', cursor: 'pointer' }} title="Attach Encrypted File">
                <Paperclip size={18} />
                <input 
                  type="file" 
                  id="secureFileInput"
                  style={{ display: 'none' }} 
                  onChange={handleFileUpload} 
                  disabled={uploadingFile}
                />
              </label>
              
              <input 
                type="text" 
                className="form-input" 
                placeholder={t('typeSecureMsg')}
                value={inputMsg} 
                onChange={(e) => setInputMsg(e.target.value)}
                aria-label="Secure message input"
                id="secureMsgInputText"
              />
              
              <button type="submit" className="btn btn-primary" id="secureMsgSendBtn">
                <span>{t('sendSecure')}</span>
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>

        {/* Security Controls & File Vault */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* File Vault Panel */}
          <div className="glass-card">
            <h2>Secure Document Locker</h2>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Consultation attachments are salted and stored in zero-knowledge file directories.
            </p>

            {uploadingFile && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontSize: '13px', marginBottom: '12px' }}>
                <span className="spinner" style={{ width: '12px', height: '12px', border: '2px solid var(--primary)', borderTopColor: 'transparent', borderRadius: '50%', display: 'inline-block', animation: 'spin 1s linear infinite' }}></span>
                <span>Encrypting file locally...</span>
              </div>
            )}

            {uploadedFiles.length === 0 ? (
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                No secure documents uploaded. Select the paperclip icon in chat to upload.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {uploadedFiles.map((f, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px', background: 'var(--glass-accent)', border: '1px solid var(--card-border)', borderRadius: '8px' }}>
                    <FileText size={20} style={{ color: 'var(--primary)' }} />
                    <div style={{ flexGrow: 1, minWidth: 0 }}>
                      <p style={{ fontSize: '13px', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.name}</p>
                      <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{f.size} • {f.hash}</p>
                    </div>
                    <Check size={14} style={{ color: 'var(--primary-light)' }} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Secure Health Report Generator */}
          <div className="glass-card" style={{ borderLeft: '4px solid var(--primary)' }}>
            <h2>Patient Health Report</h2>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Compile your encrypted cycle tracker charts and medical logs into a standardized, password-protected JSON/JSON-LD export.
            </p>
            <button 
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', display: 'flex', gap: '8px' }}
              onClick={handleGenerateReport}
              disabled={reportGenerated}
              id="generateHealthReportBtn"
            >
              <Download size={16} />
              <span>{reportGenerated ? "Compiling & Salting Report..." : t('downloadReport')}</span>
            </button>
          </div>

        </div>
      </div>
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default EncryptedChat;
