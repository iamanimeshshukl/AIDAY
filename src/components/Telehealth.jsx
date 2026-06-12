import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useUser } from '../context/UserContext';
import { 
  Video, Calendar, Star, Stethoscope, VideoOff, Mic, MicOff, PhoneOff, Award, Check
} from 'lucide-react';

const doctorsCatalog = [
  {
    id: 101,
    name: "Dr. Elena Rostova",
    specialty: "Gynecology",
    experience: "12 years",
    rating: 4.9,
    reviews: 142,
    fee: "$75",
    avail: "Today, 4:00 PM",
    avatar: "ER"
  },
  {
    id: 102,
    name: "Dr. Priya Nair",
    specialty: "Endocrinology",
    experience: "15 years",
    rating: 4.8,
    reviews: 98,
    fee: "$90",
    avail: "Tomorrow, 10:00 AM",
    avatar: "PN"
  },
  {
    id: 103,
    name: "Dr. Sarah Jenkins",
    specialty: "Mental Health",
    experience: "9 years",
    rating: 4.9,
    reviews: 215,
    fee: "$60",
    avail: "June 14, 2:30 PM",
    avatar: "SJ"
  },
  {
    id: 104,
    name: "Dr. Chloe Martin",
    specialty: "Cycle Nutrition",
    experience: "8 years",
    rating: 4.7,
    reviews: 83,
    fee: "$55",
    avail: "June 15, 11:00 AM",
    avatar: "CM"
  }
];

const Telehealth = () => {
  const { t } = useLanguage();
  const { appointments, addAppointment, updateAppointments } = useUser();
  const [filterSpec, setFilterSpec] = useState('all');
  const [bookingSuccess, setBookingSuccess] = useState('');
  const [activeCallRoom, setActiveCallRoom] = useState(null); // id of appt in active call

  // Video call controls mockup state
  const [micActive, setMicActive] = useState(true);
  const [videoActive, setVideoActive] = useState(true);

  const filteredDoctors = filterSpec === 'all' 
    ? doctorsCatalog 
    : doctorsCatalog.filter(doc => doc.specialty.toLowerCase() === filterSpec.toLowerCase());

  const handleBook = (doc) => {
    const isAlreadyBooked = appointments.some(appt => appt.doctorId === doc.id && appt.status === 'scheduled');
    if (isAlreadyBooked) {
      setBookingSuccess(`You already have a scheduled session with ${doc.name}`);
      setTimeout(() => setBookingSuccess(''), 3000);
      return;
    }

    const appt = {
      id: Date.now(),
      doctorId: doc.id,
      doctorName: doc.name,
      specialty: doc.specialty,
      time: doc.avail,
      status: 'scheduled',
      date: new Date().toLocaleDateString()
    };
    addAppointment(appt);
    setBookingSuccess(`${t('consultationScheduled')} ${doc.name}`);
    setTimeout(() => setBookingSuccess(''), 4000);
  };

  const startCall = (apptId) => {
    setActiveCallRoom(apptId);
  };

  const endCall = () => {
    // Mark appointment as completed
    const updated = appointments.map(appt => 
      appt.id === activeCallRoom ? { ...appt, status: 'completed' } : appt
    );
    updateAppointments(updated);
    setActiveCallRoom(null);
  };

  return (
    <div className="fade-in" style={{ paddingBottom: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <Video size={28} style={{ color: 'var(--primary-light)' }} />
        <div>
          <h1>{t('telehealthTitle')}</h1>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{t('telehealthSub')}</p>
        </div>
      </div>

      {bookingSuccess && (
        <div className="alert-banner alert-success fade-in">
          <Check size={18} />
          <span>{bookingSuccess}</span>
        </div>
      )}

      {/* Video Consultation Room Mock Overlay */}
      {activeCallRoom && (
        (() => {
          const appt = appointments.find(a => a.id === activeCallRoom);
          return (
            <div className="glass-card fade-in" style={{ background: '#020617', border: '2px solid var(--primary)', padding: '20px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h2 style={{ color: '#ffffff', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="pulse-dot" style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }}></span>
                  {t('activeVideoCall')} - {appt?.doctorName}
                </h2>
                <span style={{ fontSize: '12px', color: 'var(--primary-light)', padding: '4px 8px', background: 'rgba(13, 148, 136, 0.2)', borderRadius: '4px' }}>
                  E2EE Clinically Secured Channel
                </span>
              </div>

              {/* Video Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '16px',
                height: '350px',
                position: 'relative',
                borderRadius: '8px',
                overflow: 'hidden',
                background: '#0f172a'
              }}>
                {/* Doctor Main Stream */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: 'white',
                  height: '100%',
                  background: 'radial-gradient(circle, #1e293b 0%, #0f172a 100%)',
                  position: 'relative'
                }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '28px', fontWeight: 'bold' }}>
                    {appt?.doctorName.split(' ').pop()?.slice(0, 2).toUpperCase()}
                  </div>
                  <p style={{ marginTop: '12px', fontSize: '18px', fontWeight: 600 }}>{appt?.doctorName}</p>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{appt?.specialty} Specialist</p>

                  <div style={{ position: 'absolute', bottom: '12px', left: '12px', background: 'rgba(0,0,0,0.6)', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span className="pulse-dot" style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }}></span>
                    Doctor Feed (Connected)
                  </div>
                </div>

                {/* Patient Small Picture-in-Picture */}
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  width: '100px',
                  height: '130px',
                  borderRadius: '6px',
                  background: '#1e293b',
                  border: '1.5px solid var(--secondary)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: '#94a3b8',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                  fontSize: '11px'
                }}>
                  {videoActive ? (
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--secondary)', margin: '0 auto 6px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontWeight: 700 }}>
                        U
                      </div>
                      <span>You (Live)</span>
                    </div>
                  ) : (
                    <div style={{ textAlign: 'center' }}>
                      <VideoOff size={18} style={{ marginBottom: '4px' }} />
                      <span>Camera Off</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Video Call Controls */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '16px',
                marginTop: '16px'
              }}>
                <button 
                  className="btn" 
                  style={{
                    backgroundColor: micActive ? 'var(--card-border)' : '#ef4444',
                    color: micActive ? 'var(--text-primary)' : '#ffffff',
                    borderRadius: '50%',
                    width: '48px',
                    height: '48px',
                    padding: '0',
                    justifyContent: 'center'
                  }}
                  onClick={() => setMicActive(!micActive)}
                  title="Toggle Microphone"
                >
                  {micActive ? <Mic size={20} /> : <MicOff size={20} />}
                </button>

                <button 
                  className="btn" 
                  style={{
                    backgroundColor: videoActive ? 'var(--card-border)' : '#ef4444',
                    color: videoActive ? 'var(--text-primary)' : '#ffffff',
                    borderRadius: '50%',
                    width: '48px',
                    height: '48px',
                    padding: '0',
                    justifyContent: 'center'
                  }}
                  onClick={() => setVideoActive(!videoActive)}
                  title="Toggle Camera"
                >
                  {videoActive ? <Video size={20} /> : <VideoOff size={20} />}
                </button>

                <button 
                  className="btn" 
                  style={{
                    backgroundColor: '#ef4444',
                    color: '#ffffff',
                    borderRadius: '50%',
                    width: '48px',
                    height: '48px',
                    padding: '0',
                    justifyContent: 'center'
                  }}
                  onClick={endCall}
                  title="End Consultation"
                  id="endConsultationBtn"
                >
                  <PhoneOff size={20} />
                </button>
              </div>
            </div>
          );
        })()
      )}

      {/* Main Grid */}
      <div className="dashboard-grid">
        
        {/* Left Column: Doctor Listings */}
        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px'
          }}>
            <h2>Certified Clinicians</h2>
            
            <select 
              value={filterSpec} 
              onChange={(e) => setFilterSpec(e.target.value)}
              className="lang-select"
              aria-label="Filter Specialty"
              id="filterSpecialtySelect"
            >
              <option value="all">{t('specialties')}</option>
              <option value="gynecology">{t('gyn')}</option>
              <option value="endocrinology">{t('endo')}</option>
              <option value="mental health">{t('mental')}</option>
              <option value="cycle nutrition">{t('nutrition')}</option>
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {filteredDoctors.map(doc => (
              <div key={doc.id} className="glass-card doctor-card">
                <div className="doctor-avatar">{doc.avatar}</div>
                <div style={{ flexGrow: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <h3 style={{ fontSize: '16px' }}>{doc.name}</h3>
                    <span style={{ fontSize: '10px', display: 'flex', alignItems: 'center', gap: '2px', background: 'rgba(251, 191, 36, 0.1)', padding: '2px 6px', borderRadius: '4px', color: '#fbbf24', fontWeight: 700 }}>
                      <Star size={8} fill="#fbbf24" stroke="none" />
                      {doc.rating}
                    </span>
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    {doc.specialty} • {doc.experience} Experience
                  </p>
                  <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
                    Consultation Fee: <strong>{doc.fee}</strong>
                  </p>
                </div>
                <button 
                  className="btn btn-primary" 
                  style={{ padding: '8px 14px', fontSize: '12px' }}
                  onClick={() => handleBook(doc)}
                  id={`bookDocBtn_${doc.id}`}
                >
                  <Calendar size={12} />
                  <span>{t('bookConsultation')}</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Appointment Schedule Management */}
        <div className="glass-card">
          <h2>Consultation Schedules</h2>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            Clinically approved telehealth connections. Access codes are validated via patient signature.
          </p>

          {appointments.length === 0 ? (
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              No appointments scheduled. Filter specialties and select a clinician on the left.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {appointments.map(appt => (
                <div 
                  key={appt.id} 
                  style={{
                    padding: '16px',
                    background: appt.status === 'scheduled' ? 'var(--glass-accent)' : 'rgba(0,0,0,0.1)',
                    border: '1px solid var(--card-border)',
                    borderRadius: '8px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: '15px' }}>{appt.doctorName}</h3>
                    <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                      {appt.specialty} • {appt.time}
                    </p>
                    <span style={{ 
                      fontSize: '10px', 
                      display: 'inline-block', 
                      marginTop: '4px',
                      padding: '2px 6px',
                      borderRadius: '4px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      background: appt.status === 'scheduled' ? 'rgba(13,148,136,0.15)' : 'rgba(148,163,184,0.15)',
                      color: appt.status === 'scheduled' ? 'var(--primary-light)' : 'var(--text-secondary)'
                    }}>
                      {appt.status}
                    </span>
                  </div>

                  {appt.status === 'scheduled' && (
                    <button 
                      className="btn btn-primary"
                      style={{ padding: '8px 12px', fontSize: '12px', display: 'flex', gap: '6px' }}
                      onClick={() => startCall(appt.id)}
                      id={`startCallBtn_${appt.id}`}
                    >
                      <Video size={14} />
                      <span>{t('startVideoRoom')}</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Telehealth;
