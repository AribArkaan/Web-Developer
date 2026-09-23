import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

// NOTE: Tambahkan font Press Start 2P di index.html:
// <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet">

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  // Generate random particles
  const particles = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    top: `${Math.random() * 85 + 5}%`,
    left: `${Math.random() * 95 + 2}%`,
    opacity: Math.random() * 0.4 + 0.15,
    size: Math.random() > 0.5 ? 4 : 3,
  }));

  // Generate crosses
  const crosses = [
    { top: '10%', left: '10%', scale: 1, opacity: 0.35 },
    { top: '55%', left: '6%', scale: 0.6, opacity: 0.15 },
    { top: '25%', left: '86%', scale: 0.7, opacity: 0.2 },
    { top: '75%', left: '90%', scale: 0.5, opacity: 0.15 },
    { top: '40%', left: '3%', scale: 0.8, opacity: 0.1 },
  ];

  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [''];

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{
        fontFamily: "'Press Start 2P', cursive",
        background: 'linear-gradient(180deg, #0a1628 0%, #0f1d35 35%, #1a1a3e 65%, #2d1b4e 100%)',
      }}
    >
      {/* ===== PARTICLES ===== */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-none"
          style={{
            top: p.top,
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: '#4fc3f7',
            opacity: p.opacity,
            zIndex: 1,
          }}
        />
      ))}

      {/* ===== CROSS DECORATIONS ===== */}
      {crosses.map((c, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: c.top,
            left: c.left,
            width: '20px',
            height: '20px',
            opacity: c.opacity,
            transform: `scale(${c.scale})`,
            zIndex: 1,
          }}
        >
          <div
            className="absolute"
            style={{
              width: '20px',
              height: '3px',
              backgroundColor: '#4fc3f7',
              top: '8.5px',
              left: 0,
            }}
          />
          <div
            className="absolute"
            style={{
              width: '3px',
              height: '20px',
              backgroundColor: '#4fc3f7',
              top: 0,
              left: '8.5px',
            }}
          />
        </div>
      ))}

      {/* ===== PIXEL GROUND EFFECT ===== */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: '100px',
          background: 'repeating-linear-gradient(90deg, transparent, transparent 6px, rgba(100,80,180,0.12) 6px, rgba(100,80,180,0.12) 12px)',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)',
          zIndex: 1,
        }}
      >
        <div
          className="absolute bottom-0 left-0 right-0"
          style={{
            height: '50px',
            background: 'repeating-linear-gradient(90deg, rgba(80,60,160,0.25), rgba(80,60,160,0.25) 10px, rgba(60,40,140,0.25) 10px, rgba(60,40,140,0.25) 20px)',
          }}
        />
      </div>

      {/* ===== NAVIGATION ===== */}
      <nav className="relative z-10 flex justify-center gap-4 md:gap-7 px-4 py-5 flex-wrap">
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace('/', '')}`}
            className="text-white hover:text-[#4fc3f7] transition-colors duration-300"
            style={{ fontSize: '9px', textDecoration: 'none' }}
          >
            {item}
          </a>
        ))}
      </nav>

      {/* ===== MAIN CONTENT ===== */}
      <div className="relative z-5 flex-1 flex items-center justify-between px-6 md:px-16 lg:px-20 py-10 max-w-7xl mx-auto w-full">

        {/* ===== LEFT CONTENT ===== */}
        <div className="flex-1 max-w-xl">
          {/* Name - ARIB */}
          <h1
            className="text-white leading-tight tracking-wide"
            style={{
              fontSize: 'clamp(32px, 6vw, 56px)',
              textShadow: `
                -3px -3px 0 #000, 3px -3px 0 #000, -3px 3px 0 #000, 3px 3px 0 #000,
                -3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000,
                -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000
              `,
            }}
          >
            ARIB
          </h1>

          {/* Name - ARKAAN */}
          <h1
            className="text-white leading-tight tracking-wide mt-1"
            style={{
              fontSize: 'clamp(32px, 6vw, 56px)',
              textShadow: `
                -3px -3px 0 #000, 3px -3px 0 #000, -3px 3px 0 #000, 3px 3px 0 #000,
                -3px 0 0 #000, 3px 0 0 #000, 0 -3px 0 #000, 0 3px 0 #000,
                -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000
              `,
            }}
          >
            ARKAAN
          </h1>

          {/* Tagline Box */}
          <div
            className="inline-block mt-4 px-4 py-2"
            style={{
              background: 'rgba(0, 0, 0, 0.45)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
            }}
          >
            <span className="text-white" style={{ fontSize: '9px', letterSpacing: '0.5px', borderRadius: '50%' }}>
              WEB DEVELOPER / 3D SKETCHUP DESIGNER
            </span>
          </div>

          {/* Description */}
          <p
            className="text-white mt-4 leading-relaxed"
            style={{ fontSize: '15px', lineHeight: 1.9, maxWidth: '920px' }}
          >
            Graduate Informatics Student at ITENAS Bandung.<br />
            Passionate about creating beautiful and functional web experiences.
          </p>

          
        </div>

        {/* ===== RIGHT CONTENT - CHARACTER IMAGE ===== */}
        <div className="hidden lg:flex flex-1 justify-end items-end">
          <div className="relative w-[350px] h-[450px]">
            {/* Ganti src dengan gambar character-mu */}
            <img
              src="/aset/character.png"
              alt="Arib Arkaan Fadhullah"
              className="w-full h-full object-contain object-bottom"
              style={{ imageRendering: 'pixelated' }}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
              }}
            />
          </div>
        </div>
      </div>

      {/* ===== SCROLL INDICATOR ===== */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white hover:text-[#4fc3f7] transition-colors z-10"
        style={{ animation: 'bounce 2s infinite' }}
        aria-label="Scroll down"
      >
        <ChevronDown size={28} strokeWidth={3} />
      </button>

      {/* Bounce animation */}
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }
      `}</style>
    </section>
  );
};

export default Hero;