export function StaticFallback() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-10 pointer-events-none flex items-center justify-center px-6"
    >
      <div className="relative flex w-full max-w-2xl items-center justify-center">
        <svg
          viewBox="0 0 640 360"
          fill="none"
          className="h-auto w-full drop-shadow-[0_24px_40px_rgba(10,16,29,0.12)]"
        >
          {/* Base plinth box */}
          <polygon
            points="90,255 330,315 550,245 310,185"
            fill="#E8EDF4"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          <polygon
            points="90,255 330,315 330,330 90,270"
            fill="#D4DCE8"
          />
          <polygon
            points="330,315 550,245 550,260 330,330"
            fill="#C2CDDF"
          />

          {/* Left wall box */}
          <polygon
            points="145,145 245,170 245,265 145,240"
            fill="#F8FAFC"
            stroke="#141C2B"
            strokeWidth="2"
          />
          {/* Blue accent modular door box */}
          <polygon
            points="170,175 215,186 215,256 170,245"
            fill="#0057FF"
          />

          {/* Glazed front bay box */}
          <polygon
            points="245,170 485,112 485,205 245,265"
            fill="#BDD6FF"
            fillOpacity="0.45"
            stroke="#141C2B"
            strokeWidth="2"
          />

          {/* Interior placeholder boxes */}
          <polygon
            points="280,185 365,164 365,222 280,243"
            fill="#FFFFFF"
            stroke="#0057FF"
            strokeWidth="1.5"
          />
          <polygon
            points="385,160 455,143 455,198 385,215"
            fill="#E9EFF7"
            stroke="#64748B"
            strokeWidth="1.5"
          />

          {/* Roof deck box */}
          <polygon
            points="120,130 360,72 515,108 260,168"
            fill="#1C2536"
          />
          {/* Top modular unit boxes */}
          <polygon
            points="205,108 320,80 390,96 275,124"
            fill="#0057FF"
            fillOpacity="0.88"
          />
        </svg>
      </div>
    </div>
  );
}
