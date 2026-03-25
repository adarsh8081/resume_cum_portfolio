export default function NotchedCard({ children, className = '', notch = 18 }) {
  // We use CSS clip-path for the card body
  // And absolute positioned SVGs for the top-left and bottom-right 1px borders
  
  return (
    <div 
      className={`notched-wrapper ${className}`} 
      style={{
        position: 'relative',
        background: 'var(--off-white)', /* Deep grey #0a0a0a */
        padding: '32px',
        color: 'var(--text-dark)',
        clipPath: `polygon(${notch}px 0%, 100% 0%, 100% calc(100% - ${notch}px), calc(100% - ${notch}px) 100%, 0% 100%, 0% ${notch}px)`
      }}
    >
      {/* SVG Border Tracer for the specific corner notches */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10 }}
        preserveAspectRatio="none"
      >
        <path
          d={`M ${notch} 0 L 10000 0 L 10000 calc(100% - ${notch}) L calc(100% - ${notch}) 100% L 0 100% L 0 ${notch} Z`}
          fill="none"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div style={{ position: 'relative', zIndex: 2 }}>
        {children}
      </div>
    </div>
  );
}
