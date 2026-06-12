import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useUser } from '../context/UserContext';
import { 
  Calendar, Activity, TrendingUp, Info, PlusCircle, Smile
} from 'lucide-react';

const Dashboard = () => {
  const { t } = useLanguage();
  const { periodLogs, addPeriodLog } = useUser();

  // Inputs
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [cycleLen, setCycleLen] = useState(28);
  const [intensity, setIntensity] = useState('medium');
  const [successMsg, setSuccessMsg] = useState('');

  // Cycle states computed
  const [currentDay, setCurrentDay] = useState(1);
  const [daysRemaining, setDaysRemaining] = useState(28);
  const [phase, setPhase] = useState('follicular');
  const [predictedDate, setPredictedDate] = useState('');

  useEffect(() => {
    if (periodLogs.length > 0) {
      const latestLog = periodLogs[0];
      const start = new Date(latestLog.date);
      const today = new Date();
      
      // Calculate days difference
      const diffTime = Math.abs(today - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      const len = latestLog.duration || 28;
      
      // Determine cycle day using modular arithmetic for recurrence
      const cycleDayCalc = (diffDays % len) === 0 ? len : (diffDays % len);
      setCurrentDay(cycleDayCalc);
      
      const remaining = len - cycleDayCalc;
      setDaysRemaining(remaining);
      
      // Determine Phase
      if (cycleDayCalc <= 5) {
        setPhase('menstrual');
      } else if (cycleDayCalc <= 13) {
        setPhase('follicular');
      } else if (cycleDayCalc === 14) {
        setPhase('ovulatory');
      } else {
        setPhase('luteal');
      }

      // Predicted next period date
      const nextStart = new Date(start);
      // We project forward based on how many cycles have occurred since the logged start
      const cyclesElapsed = Math.floor(diffDays / len) + 1;
      nextStart.setDate(start.getDate() + (cyclesElapsed * len));
      setPredictedDate(nextStart.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }));
    } else {
      // Defaults if no log exists
      setCurrentDay(12);
      setDaysRemaining(16);
      setPhase('follicular');
      const nextDate = new Date();
      nextDate.setDate(nextDate.getDate() + 16);
      setPredictedDate(nextDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }));
    }
  }, [periodLogs]);

  const handleSubmit = (e) => {
    e.preventDefault();
    addPeriodLog({
      date: startDate,
      duration: parseInt(cycleLen),
      flow: intensity
    });
    setSuccessMsg('Cycle logged successfully. Projections updated.');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  // SVGs for custom hormone trend curves
  // Width: 600, Height: 200
  // Estrogen peaks around day 12 and 21
  const estrogenPath = "M 20 160 Q 150 140 260 40 T 350 150 Q 430 80 500 110 T 580 160";
  // Progesterone peaks around day 21
  const progesteronePath = "M 20 180 Q 280 180 300 170 C 380 120 420 30 460 30 Q 520 30 580 180";
  // LH spikes sharply around day 13-14
  const lhPath = "M 20 175 L 260 175 L 285 20 L 310 175 L 580 175";
  // FSH has a mild peak at start and day 13-14
  const fshPath = "M 20 150 Q 80 130 150 150 T 260 150 L 285 100 L 310 150 T 580 150";

  // Compute position of the vertical indicator bar (from cycle day)
  const indicatorX = 20 + ((currentDay - 1) / 27) * 560;

  return (
    <div className="fade-in" style={{ paddingBottom: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <Activity size={28} style={{ color: 'var(--primary-light)' }} />
        <h1>{t('dashboard')}</h1>
      </div>

      {successMsg && (
        <div className="alert-banner alert-success fade-in">
          <Smile size={18} />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="dashboard-grid">
        {/* Left Column: Period log input & circular countdown */}
        <div style={{ display: 'flex', flexTarget: 'column', flexDirection: 'column', gap: '24px' }}>
          
          {/* Circular Countdown Tracker */}
          <div className="glass-card" style={{ textAlign: 'center' }}>
            <h2>{t('predictedCycle')}</h2>
            <div className="cycle-circle-container">
              <svg className="cycle-svg" width="220" height="220">
                <defs>
                  <linearGradient id="cycleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--primary)" />
                    <stop offset="100%" stopColor="var(--secondary)" />
                  </linearGradient>
                </defs>
                <circle className="cycle-circle-bg" cx="110" cy="110" r="95" />
                <circle 
                  className="cycle-circle-fill" 
                  cx="110" 
                  cy="110" 
                  r="95" 
                  strokeDasharray="597" 
                  strokeDashoffset={597 - (597 * currentDay) / cycleLen}
                />
              </svg>
              <div className="cycle-center-text">
                <span className="cycle-days-num">{currentDay}</span>
                <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>{t('cycleDay')}</p>
              </div>
            </div>
            <p style={{ fontWeight: 700, fontSize: '16px', color: 'var(--primary-light)' }}>
              {daysRemaining} {t('daysUntilPeriod')}
            </p>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '6px' }}>
              Next Start: <strong style={{ color: 'var(--text-primary)' }}>{predictedDate}</strong>
            </p>
          </div>

          {/* Period Tracker Logger Form */}
          <div className="glass-card">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <PlusCircle size={20} style={{ color: 'var(--secondary)' }} />
              {t('logPeriod')}
            </h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label htmlFor="logDate" style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: 600 }}>
                  {t('periodStartDate')}
                </label>
                <input 
                  type="date" 
                  id="logDate"
                  className="form-input" 
                  value={startDate} 
                  onChange={(e) => setStartDate(e.target.value)}
                  required 
                />
              </div>

              <div>
                <label htmlFor="cycleLenInput" style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: 600 }}>
                  {t('cycleLength')}
                </label>
                <input 
                  type="number" 
                  id="cycleLenInput"
                  className="form-input" 
                  min="20" 
                  max="45" 
                  value={cycleLen} 
                  onChange={(e) => setCycleLen(e.target.value)}
                  required 
                />
              </div>

              <div>
                <label htmlFor="intensitySelect" style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: 600 }}>
                  {t('flowIntensity')}
                </label>
                <select 
                  id="intensitySelect"
                  className="form-input" 
                  value={intensity} 
                  onChange={(e) => setIntensity(e.target.value)}
                >
                  <option value="light">{t('light')}</option>
                  <option value="medium">{t('medium')}</option>
                  <option value="heavy">{t('heavy')}</option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }} id="logCycleBtn">
                {t('logPeriod')}
              </button>
            </form>
          </div>

        </div>

        {/* Right Column: Hormonal trends SVG & personalized insights */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Hormonal Trends Visualizations */}
          <div className="glass-card">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <TrendingUp size={20} style={{ color: 'var(--primary)' }} />
              {t('hormonalAnalytics')}
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              {t('hormonalTrends')}
            </p>

            <div style={{ position: 'relative', overflowX: 'auto' }}>
              <svg viewBox="0 0 600 200" style={{ width: '100%', height: 'auto', background: 'rgba(0,0,0,0.15)', borderRadius: '8px', padding: '10px' }}>
                {/* Grid lines */}
                <line x1="20" y1="180" x2="580" y2="180" stroke="var(--card-border)" strokeWidth="1" />
                <line x1="20" y1="100" x2="580" y2="100" stroke="var(--card-border)" strokeDasharray="4" strokeWidth="1" />
                <line x1="20" y1="20" x2="580" y2="20" stroke="var(--card-border)" strokeDasharray="4" strokeWidth="1" />
                
                {/* Curves */}
                <path d={estrogenPath} fill="none" stroke="var(--primary-light)" strokeWidth="3" strokeLinecap="round" />
                <path d={progesteronePath} fill="none" stroke="var(--secondary)" strokeWidth="3" strokeLinecap="round" />
                <path d={lhPath} fill="none" stroke="#d946ef" strokeWidth="3" strokeLinecap="round" />
                <path d={fshPath} fill="none" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />

                {/* Day Indicator Line */}
                <line x1={indicatorX} y1="10" x2={indicatorX} y2="190" stroke="var(--text-primary)" strokeWidth="2" strokeDasharray="3" />
                <circle cx={indicatorX} cy="100" r="5" fill="var(--text-primary)" />
              </svg>
            </div>

            <div className="chart-legend">
              <div className="legend-item">
                <div className="legend-color" style={{ backgroundColor: 'var(--primary-light)' }} />
                <span style={{ color: 'var(--primary-light)', fontWeight: 600 }}>{t('estrogen')}</span>
              </div>
              <div className="legend-item">
                <div className="legend-color" style={{ backgroundColor: 'var(--secondary)' }} />
                <span style={{ color: 'var(--secondary)', fontWeight: 600 }}>{t('progesterone')}</span>
              </div>
              <div className="legend-item">
                <div className="legend-color" style={{ backgroundColor: '#d946ef' }} />
                <span style={{ color: '#d946ef', fontWeight: 600 }}>{t('luteinizingHormone')}</span>
              </div>
              <div className="legend-item">
                <div className="legend-color" style={{ backgroundColor: '#f97316' }} />
                <span style={{ color: '#f97316', fontWeight: 600 }}>{t('fshHormone')}</span>
              </div>
            </div>
          </div>

          {/* Wellness Insights Phase Panel */}
          <div className="glass-card" style={{ borderLeft: '4px solid var(--secondary)' }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <Info size={20} style={{ color: 'var(--secondary)' }} />
              {t('wellnessInsights')}
            </h2>
            <p style={{ fontSize: '14px', fontWeight: 600, marginBottom: '6px' }}>
              {t('currentPhase')}: <span style={{ color: 'var(--secondary)', fontSize: '16px', fontWeight: 700 }}>
                {phase === 'menstrual' && t('menstrualPhase')}
                {phase === 'follicular' && t('follicularPhase')}
                {phase === 'ovulatory' && t('ovulatoryPhase')}
                {phase === 'luteal' && t('lutealPhase')}
              </span>
            </p>
            <div style={{ background: 'var(--glass-accent)', padding: '16px', borderRadius: '8px', fontSize: '14px', marginTop: '10px' }}>
              <p style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                {phase === 'menstrual' && t('menstrualTips')}
                {phase === 'follicular' && t('follicularTips')}
                {phase === 'ovulatory' && t('ovulatoryTips')}
                {phase === 'luteal' && t('lutealTips')}
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
