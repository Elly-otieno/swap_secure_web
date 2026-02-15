export const SafaricomLogo = ({ size = 50 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className="drop-shadow-sm"
  >
    <circle cx="45" cy="45" r="40" fill="url(#greenGlow)" />
    <path 
      d="M75 30C75 15 60 10 45 10C25 10 10 25 10 45C10 65 25 80 45 80C60 80 75 75 80 60" 
      stroke="#30B54A" strokeWidth="12" strokeLinecap="round" 
    />
    <path 
      d="M20 50C35 45 65 40 90 45" 
      stroke="#E41E26" strokeWidth="8" strokeLinecap="round" 
    />
    <defs>
      <radialGradient id="greenGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(45 45) rotate(90) scale(40)">
        <stop stopColor="#30B54A" stopOpacity="0.2"/>
        <stop offset="1" stopColor="#30B54A" stopOpacity="0"/>
      </radialGradient>
    </defs>
  </svg>
);