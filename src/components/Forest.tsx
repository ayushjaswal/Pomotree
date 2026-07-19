import { useState } from 'react';
import type { DailyRecord } from '../utils/localStorage';

interface Props {
  history: Record<string, DailyRecord>;
}

export const Forest: React.FC<Props> = ({ history }) => {
  const [showHistory, setShowHistory] = useState(false);
  const today = new Date().toISOString().split('T')[0];
  
  // Show all days except today (since today is handled in the main view)
  const allDays = Object.values(history)
    .filter(record => record.sessions > 0 && record.date !== today)
    .sort((a, b) => b.date.localeCompare(a.date));

  const TinyTree = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 21L12 11" stroke="#A68A7C" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="12" cy="9" r="6" fill="#A3D9A5"/>
      <circle cx="8" cy="11" r="5" fill="#7EBA81"/>
      <circle cx="16" cy="11" r="5" fill="#7EBA81"/>
      <circle cx="12" cy="7" r="2" fill="#F28B66"/>
      <circle cx="9" cy="12" r="1.5" fill="#EF7D54"/>
      <circle cx="15" cy="10" r="1.5" fill="#E87654"/>
    </svg>
  );

  return (
    <div style={{ width: '100%', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
      <button 
        onClick={() => setShowHistory(!showHistory)}
        style={{ padding: '0.8rem 2rem', background: '#fff', borderRadius: '50px', border: '1px solid var(--panel-border)', boxShadow: 'var(--panel-shadow)', color: 'var(--text-secondary)', fontWeight: 500 }}>
        {showHistory ? 'Hide Past Memories' : 'View Past Memories'}
      </button>

      {showHistory && (
        <div style={{ marginTop: '2rem', animation: 'fadeIn 0.3s ease-out', textAlign: 'left', background: '#fff', padding: '2rem', borderRadius: '24px', border: '1px solid var(--panel-border)', boxShadow: 'var(--panel-shadow)' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Your Journey</h3>
          {allDays.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No previous records found. Keep growing your forest!</p>}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {allDays.map(record => (
              <div key={record.date} style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: '#fcfaf8', padding: '1rem 1.5rem', borderRadius: '16px', border: '1px solid var(--panel-border)' }}>
                <div style={{ minWidth: '120px', color: 'var(--text-secondary)', fontWeight: 500 }}>{record.date}</div>
                <div style={{ flex: 1, display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {Array.from({ length: record.sessions }).map((_, i) => <TinyTree key={i} />)}
                </div>
                <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{record.sessions} <span style={{fontSize: '0.8rem', color: 'var(--text-secondary)'}}>trees</span></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
