import React from 'react';

interface TruckArtCharacterProps {
  className?: string;
  isMoving?: boolean;
  scale?: number;
  highlightScene?: string;
  sloganText?: string;
}

export const TruckArtCharacter: React.FC<TruckArtCharacterProps> = ({
  className = '',
  isMoving = true,
  scale = 1,
  sloganText = 'دیکھ مگر پیار سے',
}) => {
  return (
    <div
      className={`relative select-none pointer-events-none transition-transform duration-300 ${className}`}
      style={{ transform: `scale(${scale})` }}
    >
      {/* Truck Body Wrapper with Suspension Bounce */}
      <div className={`relative ${isMoving ? 'animate-bounce' : ''}`} style={{ animationDuration: '0.85s' }}>
        <svg
          viewBox="0 0 540 320"
          className="w-full h-auto drop-shadow-[0_20px_25px_rgba(0,0,0,0.65)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Gradients for Body & Metalwork */}
            <linearGradient id="truckBodyGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0B5345" />
              <stop offset="35%" stopColor="#0E6251" />
              <stop offset="70%" stopColor="#00A896" />
              <stop offset="100%" stopColor="#0B5345" />
            </linearGradient>

            <linearGradient id="goldTajGrad" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#B78628" />
              <stop offset="50%" stopColor="#FCC201" />
              <stop offset="100%" stopColor="#FFF9C4" />
            </linearGradient>

            <linearGradient id="redChamakGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E91E63" />
              <stop offset="50%" stopColor="#C2185B" />
              <stop offset="100%" stopColor="#880E4F" />
            </linearGradient>

            <linearGradient id="wheelRimGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F4B41A" />
              <stop offset="50%" stopColor="#FFD54F" />
              <stop offset="100%" stopColor="#E65100" />
            </linearGradient>

            {/* Pattern for Chamak Patti Stripes */}
            <pattern id="chamakStripePattern" width="20" height="20" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="20" stroke="#FFD700" strokeWidth="5" />
              <line x1="5" y1="0" x2="5" y2="20" stroke="#E91E63" strokeWidth="5" />
              <line x1="10" y1="0" x2="10" y2="20" stroke="#00B4D8" strokeWidth="5" />
              <line x1="15" y1="0" x2="15" y2="20" stroke="#FF6F00" strokeWidth="5" />
            </pattern>
          </defs>

          {/* 1. ORNAMENTAL TAJ (CROWN) ON ROOF */}
          <g id="crown-taj">
            <path
              d="M170 65 Q 230 15 290 65 Q 350 20 410 65 L 400 95 L 180 95 Z"
              fill="url(#goldTajGrad)"
              stroke="#D81B60"
              strokeWidth="3"
            />
            {/* Peacock & Floral Crown Embellishments */}
            <circle cx="290" cy="42" r="14" fill="#00A896" stroke="#FCC201" strokeWidth="2.5" />
            <circle cx="290" cy="42" r="7" fill="#E91E63" />
            <circle cx="230" cy="50" r="9" fill="#FF6F00" stroke="#FFF" strokeWidth="1.5" />
            <circle cx="350" cy="50" r="9" fill="#FF6F00" stroke="#FFF" strokeWidth="1.5" />
            
            {/* Crown Chamak Mirrors */}
            <polygon points="280,72 290,60 300,72 290,84" fill="#E0F7FA" stroke="#FCC201" strokeWidth="1.5" />
            <polygon points="220,74 230,64 240,74 230,84" fill="#E0F7FA" stroke="#FCC201" strokeWidth="1.5" />
            <polygon points="340,74 350,64 360,74 350,84" fill="#E0F7FA" stroke="#FCC201" strokeWidth="1.5" />
          </g>

          {/* 2. MAIN CARGO BODY (BACK TRUCK) */}
          <rect x="50" y="80" width="280" height="150" rx="6" fill="url(#truckBodyGrad)" stroke="#FCC201" strokeWidth="3" />
          
          {/* Cargo Body Panels with Colorful Truck Art Painting */}
          <rect x="62" y="92" width="256" height="126" rx="4" fill="#06281E" />
          
          {/* Painted Panel 1: Traditional Floral Arch & Peacock */}
          <rect x="70" y="100" width="115" height="110" rx="4" fill="#880E4F" stroke="#F4B41A" strokeWidth="2" />
          {/* Peacocks / Florals */}
          <path d="M127 195 Q 127 140 100 135 Q 145 130 155 175 Z" fill="#00A896" />
          <circle cx="102" cy="132" r="7" fill="#FFD54F" stroke="#D81B60" strokeWidth="1.5" />
          <circle cx="100" cy="130" r="2" fill="#000" />
          {/* Lotus / Gulab Flower */}
          <path d="M127 120 C 115 110 115 95 127 88 C 139 95 139 110 127 120 Z" fill="#FF1744" stroke="#FFF" strokeWidth="1" />
          <path d="M112 115 C 105 105 112 95 120 95 C 122 105 118 112 112 115 Z" fill="#FF80AB" />
          <path d="M142 115 C 149 105 142 95 134 95 C 132 105 136 112 142 115 Z" fill="#FF80AB" />

          {/* Painted Panel 2: Wedding Motif & Urdu Calligraphy */}
          <rect x="195" y="100" width="115" height="110" rx="4" fill="#0B2545" stroke="#F4B41A" strokeWidth="2" />
          <circle cx="252" cy="140" r="32" fill="#E65100" stroke="#FCC201" strokeWidth="2" />
          {/* Heart / Wedding Doli Silhouette */}
          <path d="M252 130 C 242 115 228 128 252 152 C 276 128 262 115 252 130 Z" fill="#FFD700" />
          <text x="252" y="195" fill="#FFE082" fontSize="13" fontWeight="bold" fontFamily="Gulzar, serif" textAnchor="middle">
            سدا خوش رہو
          </text>

          {/* Chamak Patti Stripes along the body */}
          <rect x="50" y="215" width="280" height="15" fill="url(#chamakStripePattern)" stroke="#FCC201" strokeWidth="1" />

          {/* 3. TRUCK CABIN (FRONT DRIVER CAB) */}
          <path
            d="M330 95 L 430 95 Q 460 95 475 130 L 495 180 Q 505 205 505 230 L 330 230 Z"
            fill="url(#redChamakGrad)"
            stroke="#FCC201"
            strokeWidth="3.5"
          />

          {/* Cabin Windshield with Stickers */}
          <path
            d="M350 108 L 420 108 L 458 165 L 350 165 Z"
            fill="#B2EBF2"
            stroke="#F4B41A"
            strokeWidth="2"
            opacity="0.9"
          />
          {/* Sticker on Windshield: "ماشاءاللہ" */}
          <rect x="365" y="114" width="70" height="20" rx="3" fill="#004D40" stroke="#FFD54F" strokeWidth="1" />
          <text x="400" y="129" fill="#FFF" fontSize="11" fontWeight="bold" fontFamily="Gulzar, serif" textAnchor="middle">
            ماشاءاللہ
          </text>

          {/* Driver Door & Floral Art */}
          <rect x="350" y="175" width="70" height="50" rx="3" fill="#FF6F00" stroke="#FCC201" strokeWidth="2" />
          <circle cx="385" cy="200" r="14" fill="#00A896" stroke="#FFF" strokeWidth="1.5" />
          <text x="385" y="204" fill="#FFF" fontSize="10" textAnchor="middle">🌸</text>
          {/* Door Handle */}
          <rect x="405" y="185" width="8" height="4" rx="1" fill="#FFF" stroke="#666" />

          {/* Truck Hood & Bonnet Ornaments */}
          <path d="M465 175 L 500 185 L 505 230 L 450 230 Z" fill="#F4B41A" stroke="#C2185B" strokeWidth="2" />
          {/* Heavy Chrome Grill */}
          <rect x="495" y="195" width="12" height="35" rx="2" fill="#E0E0E0" stroke="#333" strokeWidth="1.5" />
          <line x1="497" y1="202" x2="505" y2="202" stroke="#333" strokeWidth="1" />
          <line x1="497" y1="209" x2="505" y2="209" stroke="#333" strokeWidth="1" />
          <line x1="497" y1="216" x2="505" y2="216" stroke="#333" strokeWidth="1" />
          <line x1="497" y1="223" x2="505" y2="223" stroke="#333" strokeWidth="1" />

          {/* Front Headlight (Bright Golden Glow) */}
          <circle cx="498" cy="188" r="9" fill="#FFF9C4" stroke="#FCC201" strokeWidth="2" />
          <circle cx="498" cy="188" r="5" fill="#FFF" className="animate-pulse" />

          {/* Side Mirrors with Reflective Glass */}
          <g id="side-mirror">
            <line x1="440" y1="120" x2="465" y2="105" stroke="#F4B41A" strokeWidth="3" />
            <ellipse cx="468" cy="103" rx="7" ry="14" fill="#E0F7FA" stroke="#D81B60" strokeWidth="2" />
          </g>

          {/* 4. HEAVY ORNAMENTAL FRONT & BACK BUMPERS */}
          {/* Front Bumper with Pakistani Slogan */}
          <g id="bumper">
            <rect x="440" y="230" width="75" height="24" rx="4" fill="#0B2545" stroke="#FCC201" strokeWidth="2" />
            <text x="477" y="247" fill="#FFD54F" fontSize="10" fontWeight="bold" fontFamily="Gulzar, serif" textAnchor="middle">
              {sloganText}
            </text>
          </g>

          {/* Rear Guard */}
          <rect x="40" y="230" width="40" height="22" rx="3" fill="#D81B60" stroke="#FCC201" strokeWidth="2" />

          {/* 5. HANGING TASSELS (JHUMKAS / GHUNGROOS) */}
          <g id="hanging-tassels" className="truck-tassel-swing">
            {[70, 110, 150, 190, 230, 270, 310, 360, 410, 460].map((xPos, idx) => (
              <g key={idx}>
                {/* Chain / Thread */}
                <line x1={xPos} y1="230" x2={xPos} y2="255" stroke="#F4B41A" strokeWidth="1.5" strokeDasharray="2,2" />
                {/* Bell / Pom-Pom Tassel */}
                <circle cx={xPos} cy="257" r="4.5" fill={idx % 2 === 0 ? '#E91E63' : '#00A896'} stroke="#FFF" strokeWidth="1" />
                {/* Little dangling bell */}
                <polygon points={`${xPos - 3},261 ${xPos + 3},261 ${xPos},268`} fill="#FFD700" />
              </g>
            ))}
          </g>

          {/* 6. WHEELS & ROTATING RIMS */}
          {/* Rear Dual Wheels */}
          <g id="wheel-rear-1" transform="translate(130, 245)">
            {/* Black Outer Tyre */}
            <circle cx="0" cy="0" r="42" fill="#212121" stroke="#424242" strokeWidth="4" />
            <circle cx="0" cy="0" r="34" fill="#303030" />
            {/* Rotating Rim */}
            <g className={isMoving ? 'truck-wheel-spin' : ''}>
              <circle cx="0" cy="0" r="26" fill="url(#wheelRimGrad)" stroke="#FCC201" strokeWidth="2" />
              {/* Petal Wheel spokes */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                <line
                  key={angle}
                  x1="0"
                  y1="0"
                  x2={Math.cos((angle * Math.PI) / 180) * 24}
                  y2={Math.sin((angle * Math.PI) / 180) * 24}
                  stroke="#880E4F"
                  strokeWidth="2.5"
                />
              ))}
              <circle cx="0" cy="0" r="9" fill="#00A896" stroke="#FFF" strokeWidth="2" />
              <circle cx="0" cy="0" r="4" fill="#D81B60" />
            </g>
          </g>

          {/* Front Steer Wheel */}
          <g id="wheel-front" transform="translate(425, 245)">
            <circle cx="0" cy="0" r="42" fill="#212121" stroke="#424242" strokeWidth="4" />
            <circle cx="0" cy="0" r="34" fill="#303030" />
            <g className={isMoving ? 'truck-wheel-spin' : ''}>
              <circle cx="0" cy="0" r="26" fill="url(#wheelRimGrad)" stroke="#FCC201" strokeWidth="2" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                <line
                  key={angle}
                  x1="0"
                  y1="0"
                  x2={Math.cos((angle * Math.PI) / 180) * 24}
                  y2={Math.sin((angle * Math.PI) / 180) * 24}
                  stroke="#880E4F"
                  strokeWidth="2.5"
                />
              ))}
              <circle cx="0" cy="0" r="9" fill="#00A896" stroke="#FFF" strokeWidth="2" />
              <circle cx="0" cy="0" r="4" fill="#D81B60" />
            </g>
          </g>

          {/* Mudflaps with Traditional Bird / Lotus motif */}
          <rect x="75" y="245" width="22" height="30" rx="2" fill="#E91E63" stroke="#F4B41A" strokeWidth="1.5" />
          <polygon points="86,252 82,265 90,265" fill="#FFD700" />
          <rect x="365" y="245" width="20" height="30" rx="2" fill="#E91E63" stroke="#F4B41A" strokeWidth="1.5" />
          <polygon points="375,252 371,265 379,265" fill="#FFD700" />
        </svg>

        {/* Dynamic Road Shadow */}
        <div className="w-[85%] h-5 mx-auto -mt-3 bg-black/60 rounded-full blur-md" />
      </div>
    </div>
  );
};
