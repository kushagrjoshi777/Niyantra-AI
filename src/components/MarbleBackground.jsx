export default function MarbleBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden mix-blend-multiply opacity-[0.04]">
      <svg 
        width="100%" 
        height="100%" 
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1000 1000"
      >
        <g stroke="#8a7a5a" strokeWidth="0.8" fill="none">
          {/* Main sweeping Calacatta-style veins */}
          <path d="M-100 200 C 200 300, 400 600, 1100 800" strokeWidth="2" opacity="0.9" />
          <path d="M 200 -100 C 400 200, 600 400, 1200 900" strokeWidth="1.5" opacity="0.7" />
          
          {/* Finer branching organic curves */}
          <path d="M 450 350 C 500 450, 700 400, 900 600" strokeWidth="1" />
          <path d="M 300 100 C 250 200, 150 400, 100 700" strokeWidth="0.8" opacity="0.6" />
          
          {/* Micro-fissures */}
          <path d="M 700 100 Q 750 150, 700 200" strokeWidth="0.5" opacity="0.4" />
          <path d="M 100 800 Q 150 850, 200 800" strokeWidth="0.5" opacity="0.4" />
          <path d="M 850 850 Q 900 900, 950 850" strokeWidth="0.5" opacity="0.5" />
          
          {/* Large diagonal rift */}
          <path d="M -200 900 C 300 1100, 700 500, 1200 100" strokeWidth="2.5" opacity="0.8" />
        </g>
      </svg>
    </div>
  )
}
