import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useUser } from '../context/UserContext';
import { 
  Stethoscope, Send, AlertTriangle, RefreshCw, MessageSquare
} from 'lucide-react';

const SymptomChecker = () => {
  const { t } = useLanguage();
  const { symptomLogs, addSymptomLog } = useUser();
  
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Hello! I am Zenher's AI Triage Assistant. Describe any symptoms you are experiencing (e.g. fatigue, menstrual cramps, high fever, sudden sharp pelvic pain) to receive initial guidance.", timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
  ]);
  const [inputText, setInputText] = useState('');
  const [currentTriage, setCurrentTriage] = useState(null); // { level: 'low'|'medium'|'high'|'emergency', specialty: string }
  
  const chatEndRef = useRef(null);

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = inputText.trim();
    const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    // Add user message to state
    const newMsgs = [...messages, { sender: 'user', text: userMsg, timestamp: time }];
    setMessages(newMsgs);
    setInputText('');

    // Analyze symptoms (Simulated AI parser)
    setTimeout(() => {
      let responseText = "";
      let level = "low";
      let specialty = "General Practitioner";
      
      const lowerInput = userMsg.toLowerCase();
      
      if (lowerInput.includes('fever') && (lowerInput.includes('high') || lowerInput.includes('severe') || lowerInput.includes('102') || lowerInput.includes('103'))) {
        level = "high";
        specialty = "Gynecologist / Infectious Disease";
        responseText = "A high fever accompanied by pelvic discomfort could indicate pelvic inflammatory disease (PID) or a systemic infection. We recommend seeking medical advice within 24 hours. Please monitor your temperature closely.";
      } else if (lowerInput.includes('cramp') || lowerInput.includes('cramps') || lowerInput.includes('period pain') || lowerInput.includes('dysmenorrhea')) {
        level = "low";
        specialty = "Gynecologist";
        responseText = "Menstrual cramping (dysmenorrhea) is common. Apply heat pads, stay hydrated, and practice light yoga. If the cramps are unusually severe, interfere with work, or are not relieved by standard analgesics, consider discussing hormonal options with a specialist.";
      } else if (lowerInput.includes('sharp') || lowerInput.includes('sudden') || lowerInput.includes('severe pain') || lowerInput.includes('ovary pain') || lowerInput.includes('torsion') || lowerInput.includes('appendicitis')) {
        level = "emergency";
        specialty = "Emergency Medicine / GYN Surgeon";
        responseText = "Sudden, sharp, or severe pelvic pain can be a sign of a ruptured ovarian cyst, ovarian torsion, or ectopic pregnancy. This requires immediate medical attention. Please visit the nearest emergency care facility.";
      } else if (lowerInput.includes('mood') || lowerInput.includes('anxiety') || lowerInput.includes('depress') || lowerInput.includes('pmdd') || lowerInput.includes('stress')) {
        level = "medium";
        specialty = "Mental Health / Endocrinologist";
        responseText = "Cyclical mood shifts, severe anxiety, or depressive episodes can point to PMDD (Premenstrual Dysphoric Disorder) or thyroid fluctuations. Tracking mood symptoms relative to your cycle phase is highly recommended. Book a cycle therapist or endocrinologist consultation.";
      } else if (lowerInput.includes('hair') || lowerInput.includes('acne') || lowerInput.includes('weight') || lowerInput.includes('irregular period') || lowerInput.includes('pcos')) {
        level = "medium";
        specialty = "Endocrinologist / Gynecologist";
        responseText = "Irregular periods combined with acne, weight fluctuations, or hirsutism (excess hair growth) are common indicators of PCOS (Polycystic Ovary Syndrome). A blood panel measuring free testosterone and insulin resistance is advisable.";
      } else {
        level = "low";
        specialty = "General Practitioner";
        responseText = "Thank you for sharing. These symptoms appear manageable at home. Rest, consume balanced whole foods, and log any changes. If symptoms persist or worsen over the next 48 hours, seek clinical consultation.";
      }

      setMessages(prev => [...prev, {
        sender: 'bot',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
      }]);

      const triageObj = { level, specialty, symptoms: userMsg, date: new Date().toLocaleDateString() };
      setCurrentTriage(triageObj);
      
      // Log symptom check in secure history
      addSymptomLog(triageObj);

    }, 1000);
  };

  const getTriageColor = (level) => {
    switch (level) {
      case 'low': return 'alert-success';
      case 'medium': return 'alert-warning';
      case 'high': return 'alert-warning'; // Let's color-code high risk clearly
      case 'emergency': return 'alert-danger';
      default: return '';
    }
  };

  const resetChat = () => {
    setMessages([
      { sender: 'bot', text: "Chat restarted. Describe your symptoms to screen for guidance.", timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
    ]);
    setCurrentTriage(null);
  };

  return (
    <div className="fade-in" style={{ paddingBottom: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Stethoscope size={28} style={{ color: 'var(--secondary)' }} />
          <div>
            <h1>{t('triageTitle')}</h1>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{t('triageSub')}</p>
          </div>
        </div>
        <button className="btn btn-secondary" style={{ padding: '8px 12px' }} onClick={resetChat} id="resetTriageBtn">
          <RefreshCw size={14} />
        </button>
      </div>

      <div className="dashboard-grid">
        {/* Chat Bot Interface */}
        <div className="glass-card bot-container">
          <div className="chat-messages" id="triageChatMessages">
            {messages.map((m, idx) => (
              <div key={idx} className={`message ${m.sender}`}>
                <p>{m.text}</p>
                <span style={{ fontSize: '10px', display: 'block', textAlign: 'right', marginTop: '4px', opacity: 0.7 }}>
                  {m.timestamp}
                </span>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSend} className="message-input-area">
            <input 
              type="text" 
              className="form-input" 
              placeholder={t('typeSymptoms')}
              value={inputText} 
              onChange={(e) => setInputText(e.target.value)}
              aria-label="Symptom details"
              id="triageInputText"
            />
            <button type="submit" className="btn btn-primary" id="triageSendBtn">
              <Send size={16} />
            </button>
          </form>
        </div>

        {/* Triage Alerts and Log History */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Current Assessment */}
          {currentTriage && (
            <div className="glass-card fade-in" style={{ borderLeft: '4px solid var(--secondary)' }}>
              <h2>{t('severityLevel')}</h2>
              
              <div 
                className={`alert-banner ${getTriageColor(currentTriage.level)}`}
                style={{
                  marginTop: '16px',
                  borderLeft: 'none',
                  backgroundColor: 
                    currentTriage.level === 'emergency' ? 'rgba(239, 68, 68, 0.15)' :
                    currentTriage.level === 'high' ? 'rgba(249, 115, 22, 0.15)' :
                    currentTriage.level === 'medium' ? 'rgba(234, 179, 8, 0.15)' : 'rgba(13, 148, 136, 0.15)',
                  color: 
                    currentTriage.level === 'emergency' ? '#ef4444' :
                    currentTriage.level === 'high' ? '#f97316' :
                    currentTriage.level === 'medium' ? '#eab308' : 'var(--primary-light)',
                  fontWeight: 700
                }}
              >
                <AlertTriangle size={18} />
                <span>
                  {currentTriage.level === 'low' && t('lowRisk')}
                  {currentTriage.level === 'medium' && t('mediumRisk')}
                  {currentTriage.level === 'high' && t('highRisk')}
                  {currentTriage.level === 'emergency' && t('emergencyRisk')}
                </span>
              </div>

              <div style={{ marginTop: '16px', padding: '12px', background: 'var(--glass-accent)', borderRadius: '6px', fontSize: '14px' }}>
                <p><strong>Referral Specialty:</strong> <span style={{ color: 'var(--secondary)', fontWeight: 700 }}>{currentTriage.specialty}</span></p>
                <p style={{ marginTop: '6px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                  We recommend scheduling a remote telehealth check-in or messaging your provider with details.
                </p>
              </div>
            </div>
          )}

          {/* Secure Screening History Logs */}
          <div className="glass-card">
            <h2>Screening History Logs</h2>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '14px' }}>
              These records are encrypted locally under your PIN.
            </p>
            {symptomLogs.length === 0 ? (
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                No screening logs recorded. Log your first assessment in the AI assistant.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '250px', overflowY: 'auto' }}>
                {symptomLogs.map((log, idx) => (
                  <div key={idx} style={{ padding: '10px 14px', background: 'var(--glass-accent)', border: '1px solid var(--card-border)', borderRadius: '6px', fontSize: '13px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
                      <span style={{ textTransform: 'capitalize', color: log.level === 'emergency' || log.level === 'high' ? '#ef4444' : 'var(--text-primary)' }}>
                        {log.level} Risk Alert
                      </span>
                      <span style={{ color: 'var(--text-muted)' }}>{log.date}</span>
                    </div>
                    <p style={{ marginTop: '4px', fontStyle: 'italic', color: 'var(--text-secondary)' }}>
                      "{(log.symptoms || "").slice(0, 60)}{(log.symptoms || "").length > 60 ? '...' : ''}"
                    </p>
                    <p style={{ marginTop: '4px', fontSize: '12px' }}>
                      Recommended: <strong>{log.specialty}</strong>
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SymptomChecker;
