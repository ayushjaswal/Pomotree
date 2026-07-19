import { useState } from 'react';
import type { Mode } from '../hooks/useTimer';

interface Props {
  timeLeft: number;
  isActive: boolean;
  mode: Mode;
  hasCompletedSession: boolean;
  toggle: () => void;
  reset: () => void;
  changeMode: (mode: Mode, minutes: number) => void;
}

export const Timer: React.FC<Props> = ({ timeLeft, isActive, mode, hasCompletedSession, toggle, reset, changeMode }) => {
  const [customBreak, setCustomBreak] = useState(20);
  const [customWork, setCustomWork] = useState(25);
  const [activeBreakOption, setActiveBreakOption] = useState<'5m' | '15m' | 'custom' | null>(null);
  const [activeWorkOption, setActiveWorkOption] = useState<'25m' | 'custom'>('25m');

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleModeChange = (newMode: Mode, minutes: number, option?: string) => {
    if (newMode === 'Work') {
      setActiveBreakOption(null);
      if (option) setActiveWorkOption(option as any);
    } else {
      setActiveWorkOption('25m');
      if (option) setActiveBreakOption(option as any);
    }
    changeMode(newMode, minutes);
  };

  return (
    <div className="glass-panel" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '380px', gap: '2rem', zIndex: 10 }}>
      
      {/* Mode Switcher */}
      <div style={{ display: 'flex', gap: '1rem', background: '#f5f0eb', padding: '0.5rem', borderRadius: '50px' }}>
        <button 
          onClick={() => handleModeChange('Work', activeWorkOption === '25m' ? 25 : customWork, activeWorkOption)}
          style={{ 
            padding: '0.5rem 1.5rem', 
            borderRadius: '50px', 
            background: mode === 'Work' ? 'var(--accent-color)' : 'transparent',
            color: mode === 'Work' ? '#fff' : 'var(--text-secondary)',
            fontWeight: mode === 'Work' ? '600' : '400',
            boxShadow: mode === 'Work' ? '0 4px 10px var(--accent-glow)' : 'none'
          }}>
          Work
        </button>
        <button 
          onClick={() => {
            if (hasCompletedSession) handleModeChange('Break', 5, '5m');
          }}
          disabled={!hasCompletedSession}
          title={!hasCompletedSession ? "Complete a session first" : ""}
          style={{ 
            padding: '0.5rem 1.5rem', 
            borderRadius: '50px', 
            background: mode === 'Break' ? 'var(--accent-green)' : 'transparent',
            color: mode === 'Break' ? '#fff' : 'var(--text-secondary)',
            fontWeight: mode === 'Break' ? '600' : '400',
            boxShadow: mode === 'Break' ? '0 4px 10px rgba(142, 191, 129, 0.4)' : 'none'
          }}>
          Break
        </button>
      </div>

      {/* Work Options */}
      {mode === 'Work' && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', width: '100%', animation: 'fadeIn 0.3s ease-out' }}>
           <div style={{ display: 'flex', gap: '0.5rem' }}>
             <button 
               onClick={() => handleModeChange('Work', 25, '25m')}
               style={{ padding: '0.4rem 1rem', borderRadius: '8px', border: `1px solid ${activeWorkOption === '25m' ? 'var(--accent-color)' : 'var(--panel-border)'}`, color: activeWorkOption === '25m' ? 'var(--accent-color)' : 'var(--text-secondary)' }}>
               25m
             </button>
             <button 
               onClick={() => {
                 setActiveWorkOption('custom');
                 changeMode('Work', customWork);
               }}
               style={{ padding: '0.4rem 1rem', borderRadius: '8px', border: `1px solid ${activeWorkOption === 'custom' ? 'var(--accent-color)' : 'var(--panel-border)'}`, color: activeWorkOption === 'custom' ? 'var(--accent-color)' : 'var(--text-secondary)' }}>
               Custom
             </button>
           </div>
           
           {activeWorkOption === 'custom' && (
             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '100%', padding: '0.5rem', background: '#faf8f5', borderRadius: '12px' }}>
               <input 
                 type="range" min="1" max="120" value={customWork} 
                 onChange={(e) => {
                   const val = parseInt(e.target.value);
                   setCustomWork(val);
                   changeMode('Work', val);
                 }}
                 style={{ flex: 1, accentColor: 'var(--accent-color)', cursor: 'pointer' }}
               />
               <input 
                 type="number" min="1" max="120" value={customWork}
                 onChange={(e) => {
                   const val = parseInt(e.target.value) || 1;
                   setCustomWork(val);
                   changeMode('Work', val);
                 }}
                 style={{ width: '60px', background: '#fff', border: '1px solid var(--panel-border)', color: 'var(--text-primary)', padding: '0.5rem', borderRadius: '8px', textAlign: 'center', outline: 'none' }}
               />
               <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>min</span>
             </div>
           )}
        </div>
      )}

      {/* Break Options */}
      {mode === 'Break' && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', width: '100%', animation: 'fadeIn 0.3s ease-out' }}>
           <div style={{ display: 'flex', gap: '0.5rem' }}>
             <button 
               onClick={() => handleModeChange('Break', 5, '5m')}
               style={{ padding: '0.4rem 1rem', borderRadius: '8px', border: `1px solid ${activeBreakOption === '5m' ? 'var(--accent-green)' : 'var(--panel-border)'}`, color: activeBreakOption === '5m' ? 'var(--accent-green)' : 'var(--text-secondary)' }}>
               5m
             </button>
             <button 
               onClick={() => handleModeChange('Break', 15, '15m')}
               style={{ padding: '0.4rem 1rem', borderRadius: '8px', border: `1px solid ${activeBreakOption === '15m' ? 'var(--accent-green)' : 'var(--panel-border)'}`, color: activeBreakOption === '15m' ? 'var(--accent-green)' : 'var(--text-secondary)' }}>
               15m
             </button>
             <button 
               onClick={() => {
                 setActiveBreakOption('custom');
                 changeMode('Break', customBreak);
               }}
               style={{ padding: '0.4rem 1rem', borderRadius: '8px', border: `1px solid ${activeBreakOption === 'custom' ? 'var(--accent-green)' : 'var(--panel-border)'}`, color: activeBreakOption === 'custom' ? 'var(--accent-green)' : 'var(--text-secondary)' }}>
               Custom
             </button>
           </div>
           
           {activeBreakOption === 'custom' && (
             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '100%', padding: '0.5rem', background: '#faf8f5', borderRadius: '12px' }}>
               <input 
                 type="range" min="1" max="60" value={customBreak} 
                 onChange={(e) => {
                   const val = parseInt(e.target.value);
                   setCustomBreak(val);
                   changeMode('Break', val);
                 }}
                 style={{ flex: 1, accentColor: 'var(--accent-green)', cursor: 'pointer' }}
               />
               <input 
                 type="number" min="1" max="60" value={customBreak}
                 onChange={(e) => {
                   const val = parseInt(e.target.value) || 1;
                   setCustomBreak(val);
                   changeMode('Break', val);
                 }}
                 style={{ width: '60px', background: '#fff', border: '1px solid var(--panel-border)', color: 'var(--text-primary)', padding: '0.5rem', borderRadius: '8px', textAlign: 'center', outline: 'none' }}
               />
               <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>min</span>
             </div>
           )}
        </div>
      )}

      {/* Time Display */}
      <div style={{ fontSize: '6.5rem', fontWeight: '300', lineHeight: '1', fontFamily: '"Outfit", sans-serif', letterSpacing: '-3px' }}>
        {formatTime(timeLeft)}
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
        <button 
          onClick={toggle}
          style={{ 
            flex: 2,
            padding: '1rem', 
            borderRadius: '16px', 
            background: isActive ? '#f5f0eb' : 'var(--text-primary)', 
            color: isActive ? 'var(--text-primary)' : '#fff',
            fontSize: '1.2rem',
            fontWeight: '600',
            boxShadow: isActive ? 'none' : '0 10px 20px rgba(0,0,0,0.1)'
          }}>
          {isActive ? 'Pause' : 'Start'}
        </button>
        <button 
          onClick={reset}
          style={{ 
            flex: 1,
            padding: '1rem', 
            borderRadius: '16px', 
            background: 'transparent',
            border: '1px solid var(--panel-border)',
            color: 'var(--text-secondary)',
            fontSize: '1.1rem'
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
        >
          Reset
        </button>
      </div>

    </div>
  );
};
