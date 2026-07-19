
interface Props {
  progress: number; // 0 to 100
  size?: number;
}

export const TomatoTree: React.FC<Props> = ({ progress, size = 300 }) => {
  const normalizedProgress = Math.max(0, Math.min(100, progress)) / 100;
  
  // Smoothly mapped growth stages
  const sproutScale = Math.min(1, normalizedProgress * 5); // 0.0 to 0.2
  const trunkScale = Math.max(0, Math.min(1, (normalizedProgress - 0.2) * 3.33)); // 0.2 to 0.5
  const leavesScale = Math.max(0, Math.min(1, (normalizedProgress - 0.5) * 3.33)); // 0.5 to 0.8
  const fruitScale = Math.max(0, Math.min(1, (normalizedProgress - 0.8) * 5)); // 0.8 to 1.0

  const containerStyle: React.CSSProperties = {
    width: size,
    height: size,
    position: 'relative',
    transition: 'transform 0.5s ease-out'
  };

  return (
    <div style={containerStyle}>
      <svg width="100%" height="100%" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="trunkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A68A7C" />
            <stop offset="100%" stopColor="#8C7366" />
          </linearGradient>
          <linearGradient id="leafGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A3D9A5" />
            <stop offset="100%" stopColor="#7EBA81" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Pot / Dirt (Softer for light mode) */}
        <ellipse cx="100" cy="180" rx="35" ry="8" fill="#e8dfd8" />
        <ellipse cx="100" cy="178" rx="30" ry="6" fill="#d9cec5" />

        {/* Sprout */}
        <g style={{ 
          transformOrigin: '100px 180px', 
          transform: `scale(${sproutScale * (1 - trunkScale)})`, 
          opacity: 1 - trunkScale,
          transition: 'transform 1s ease-out, opacity 1s ease-out'
        }}>
          <path d="M 100 180 Q 80 150 100 140 Q 120 150 100 180" fill="#A3D9A5" />
        </g>

        {/* Main Trunk */}
        <g style={{ 
          transformOrigin: '100px 180px', 
          transform: `scale(1, ${trunkScale})`,
          transition: 'transform 1s ease-out'
        }}>
          <path d="M 95 178 Q 90 100 100 60 Q 110 100 105 178 Z" fill="url(#trunkGrad)" />
          {/* Branches */}
          <path d="M 100 120 Q 60 100 50 80" stroke="url(#trunkGrad)" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M 100 90 Q 140 70 150 40" stroke="url(#trunkGrad)" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M 100 75 Q 70 60 65 40" stroke="url(#trunkGrad)" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>

        {/* Leaves */}
        <g style={{ 
          transformOrigin: '100px 80px', 
          transform: `scale(${leavesScale})`,
          transition: 'transform 1s cubic-bezier(0.34, 1.56, 0.64, 1)'
        }}>
          <circle cx="100" cy="45" r="32" fill="url(#leafGrad)" />
          <circle cx="65" cy="75" r="28" fill="url(#leafGrad)" />
          <circle cx="135" cy="55" r="30" fill="url(#leafGrad)" />
          <circle cx="115" cy="85" r="24" fill="url(#leafGrad)" />
          <circle cx="85" cy="95" r="22" fill="url(#leafGrad)" />
          <circle cx="50" cy="50" r="18" fill="url(#leafGrad)" />
        </g>

        {/* Tomatoes */}
        <g style={{ 
          transformOrigin: '100px 70px', 
          transform: `scale(${fruitScale})`,
          transition: 'transform 1s cubic-bezier(0.34, 1.56, 0.64, 1)',
          filter: fruitScale > 0.8 ? 'url(#glow)' : 'none'
        }}>
          <circle cx="100" cy="45" r="8" fill="#F28B66" />
          <circle cx="60" cy="75" r="9" fill="#E87654" />
          <circle cx="140" cy="50" r="7.5" fill="#EF7D54" />
          <circle cx="85" cy="95" r="7" fill="#F28B66" />
          <circle cx="120" cy="80" r="8.5" fill="#E87654" />
        </g>
      </svg>
    </div>
  );
};
