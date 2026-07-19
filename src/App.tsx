import { useState, useEffect } from 'react';
import { Timer } from './components/Timer';
import { TomatoTree } from './components/TomatoTree';
import { Forest } from './components/Forest';
import { useTimer } from './hooks/useTimer';
import type { Mode } from './hooks/useTimer';
import { saveSession, getHistory } from './utils/localStorage';
import type { DailyRecord } from './utils/localStorage';

function App() {
  const [history, setHistory] = useState<Record<string, DailyRecord>>({});
  
  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleTimerComplete = (completedMode: Mode) => {
    if (completedMode === 'Work') {
      const newHistory = saveSession();
      setHistory(newHistory);
    }
  };

  const timerState = useTimer(handleTimerComplete);
  
  const today = new Date().toISOString().split('T')[0];
  const todayRecord = history[today] || { sessions: 0, date: today };
  const hasCompletedSession = todayRecord.sessions > 0;

  return (
    <div className="app-container" style={{ width: '100%', height: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', overflowY: 'auto' }}>
      <header style={{ padding: '2rem', textAlign: 'center', zIndex: 10 }}>
        <h1 className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: '700', letterSpacing: '-1px' }}>Pomotree</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', fontSize: '1.1rem' }}>Grow your focus, plant a tree.</p>
      </header>

      <main style={{ flex: 1, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', gap: '3rem', padding: '0 2rem 2rem 2rem', flexWrap: 'wrap', zIndex: 10 }}>
        
        {/* Main Timer Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', flex: '1', maxWidth: '400px' }}>
          <Timer {...timerState} hasCompletedSession={hasCompletedSession} />
        </div>
        
        {/* Growing Tree */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', background: '#fff', padding: '2rem', borderRadius: '32px', border: '1px solid var(--panel-border)', boxShadow: 'var(--panel-shadow)', minWidth: '340px' }}>
          <h2 style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '2px' }}>
            {timerState.mode === 'Work' ? 'Growing...' : 'Resting'}
          </h2>
          <TomatoTree progress={timerState.mode === 'Work' ? timerState.progress : 100} size={280} />
          {timerState.mode === 'Break' && (
            <div style={{ color: 'var(--accent-green)', fontWeight: 500, animation: 'pulse 2s infinite ease-in-out', textAlign: 'center' }}>
              Tree planted!<br/><span style={{fontSize: '0.9rem', color: 'var(--text-secondary)'}}>Enjoy your break.</span>
            </div>
          )}
        </div>

        {/* Today's Grove (Side Panel) */}
        <div style={{ width: '320px', background: '#fff', padding: '2rem', borderRadius: '32px', border: '1px solid var(--panel-border)', boxShadow: 'var(--panel-shadow)', display: 'flex', flexDirection: 'column', minHeight: '400px' }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '0.5rem' }}>Today's Grove</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
            {todayRecord.sessions === 0 ? "You haven't planted any trees yet today. Focus up!" : `You planted ${todayRecord.sessions} tree${todayRecord.sessions !== 1 ? 's' : ''} today!`}
          </p>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignContent: 'flex-start' }}>
            {Array.from({ length: todayRecord.sessions }).map((_, i) => (
               <div key={i} style={{ animation: 'fadeIn 0.6s ease-out', background: '#fcfaf8', padding: '0.5rem', borderRadius: '16px', border: '1px solid var(--panel-border)' }} title={`Tree #${i+1}`}>
                 <TomatoTree progress={100} size={50} />
               </div>
            ))}
          </div>
        </div>

      </main>

      <div style={{ padding: '2rem', zIndex: 10 }}>
        <Forest history={history} />
      </div>
      
      {/* Subtle Background ambient effect */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        background: timerState.mode === 'Work' ? 'radial-gradient(circle at 50% 50%, rgba(239, 125, 84, 0.03) 0%, transparent 80%)' : 'radial-gradient(circle at 50% 50%, rgba(142, 191, 129, 0.03) 0%, transparent 80%)',
        transition: 'background 2s ease',
        zIndex: 0,
        pointerEvents: 'none'
      }} />
    </div>
  );
}

export default App;
