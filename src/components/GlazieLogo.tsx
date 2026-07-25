import React from 'react';

interface GlazieLogoProps {
  className?: string;
  size?: number | string;
  showSlogan?: boolean;
}

export const GlazieLogo: React.FC<GlazieLogoProps> = ({
  className = "",
  size = 180,
  showSlogan = true
}) => {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 300 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm"
      >
        {/* Warm background circle glow */}
        <circle cx="150" cy="150" r="145" fill="#FAF4ED" />

        {/* Outer Circular Line Frame with Gap */}
        <path
          d="M 60 70 A 132 132 0 1 1 240 70"
          stroke="#3D2314"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 252 82 A 132 132 0 0 1 65 245"
          stroke="#C47B49"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="4 4"
          fill="none"
        />

        {/* Accent Dots & Hearts on Outer Frame */}
        <circle cx="210" cy="40" r="3" fill="#C47B49" />
        <circle cx="218" cy="48" r="4.5" fill="#3D2314" />
        
        {/* Floating Heart top right */}
        <path
          d="M210 75 C210 72, 207 70, 204 73 C201 70, 198 72, 198 75 C198 79, 204 84, 204 84 C204 84, 210 79, 210 75 Z"
          fill="#C47B49"
        />

        {/* Botanical Olive Leaf Branch on Left */}
        <g stroke="#3D2314" strokeWidth="2" strokeLinecap="round" fill="#6B705C">
          {/* Main Stem */}
          <path d="M 52 165 C 55 130, 80 95, 96 60" fill="none" />
          
          {/* Leaves */}
          <path d="M 96 60 C 85 50, 75 58, 82 70 C 88 65, 94 62, 96 60 Z" />
          <path d="M 88 78 C 72 72, 65 82, 75 92 C 82 86, 86 82, 88 78 Z" />
          <path d="M 77 98 C 60 95, 56 108, 68 116 C 74 108, 76 102, 77 98 Z" />
          <path d="M 68 118 C 50 118, 48 132, 60 138 C 65 130, 67 124, 68 118 Z" />
          <path d="M 60 138 C 43 140, 44 154, 56 158 C 59 148, 60 142, 60 138 Z" />

          <path d="M 96 60 C 102 70, 95 80, 88 78 Z" />
          <path d="M 84 82 C 95 90, 88 102, 78 98 Z" />
          <path d="M 75 104 C 86 112, 80 122, 70 118 Z" />
        </g>

        {/* Abstract Background Pastel Arch under Coffee Cup */}
        <ellipse cx="140" cy="115" rx="45" ry="32" fill="#EBD9C8" opacity="0.6" />

        {/* Coffee Cup Shadow */}
        <ellipse cx="155" cy="138" rx="45" ry="12" fill="#C47B49" opacity="0.8" />

        {/* Ceramic Coffee Cup Container */}
        <g stroke="#3D2314" strokeWidth="2.5" strokeLinejoin="round">
          {/* Cup Handle */}
          <path
            d="M 183 95 C 205 95, 205 122, 180 122"
            fill="none"
            strokeWidth="3"
          />
          {/* Cup Body */}
          <path
            d="M 118 85 C 118 132, 182 132, 182 85 Z"
            fill="#FFFFFF"
          />
          {/* Coffee Surface */}
          <ellipse cx="150" cy="85" rx="32" ry="10" fill="#4A2E1B" />
          
          {/* Heart Latte Art */}
          <ellipse cx="150" cy="85" rx="20" ry="6.5" fill="#D49B58" opacity="0.9" />
          <path
            d="M150 87 C150 84, 146 82, 144 84.5 C142 82, 138 84, 138 87 C138 90.5, 144 94, 144 94 C144 94, 150 90.5, 150 87 Z"
            fill="#FFFFFF"
            transform="scale(0.8) translate(30, 8)"
          />
        </g>

        {/* Heart Steam Loop Rising */}
        <g stroke="#3D2314" strokeWidth="2" fill="none" strokeLinecap="round">
          {/* Swirling Heart Loop Steam */}
          <path d="M 150 74 C 150 62, 138 52, 150 42 C 160 32, 166 45, 150 54 C 138 60, 150 74, 150 74 Z" />
          
          {/* Small Top Heart Steam */}
          <path
            d="M150 36 C150 30, 142 26, 138 31 C134 26, 126 30, 126 36 C126 43, 138 52, 138 52 C138 52, 150 43, 150 36 Z"
            fill="none"
            stroke="#3D2314"
            strokeWidth="2"
            transform="scale(0.6) translate(100, -10)"
          />
        </g>

        {/* Main Title: GLAZIE (Elegant Cursive Script) */}
        <text
          x="150"
          y="190"
          textAnchor="middle"
          fill="#3D2314"
          style={{
            fontFamily: '"Dancing Script", "Great Vibes", cursive',
            fontSize: '66px',
            fontWeight: '700',
            letterSpacing: '1px'
          }}
        >
          Glazie
        </text>

        {/* Small Heart Accent on 'i' */}
        <path
          d="M217 154 C217 151, 214 149, 212 151.5 C210 149, 207 151, 207 154 C207 157.5, 212 161, 212 161 C212 161, 217 157.5, 217 154 Z"
          fill="#3D2314"
        />

        {/* Subtitle Divider Line with Heart */}
        <line x1="110" y1="206" x2="140" y2="206" stroke="#C47B49" strokeWidth="1.5" />
        <path
          d="M150 209 C150 206, 146 204, 144 206.5 C142 204, 138 206, 138 209 C138 212.5, 144 216, 144 216 C144 216, 150 212.5, 150 209 Z"
          fill="#C47B49"
          transform="scale(0.8) translate(37, 47)"
        />
        <line x1="160" y1="206" x2="190" y2="206" stroke="#C47B49" strokeWidth="1.5" />

        {/* Subtitle: CAFETERÍA */}
        <text
          x="150"
          y="228"
          textAnchor="middle"
          fill="#3D2314"
          style={{
            fontFamily: '"Montserrat", sans-serif',
            fontSize: '15px',
            fontWeight: '700',
            letterSpacing: '6px'
          }}
        >
          CAFETERÍA
        </text>

        {/* Coffee Beans & Dots Icon */}
        <g fill="#3D2314">
          <circle cx="134" cy="242" r="2.5" fill="#C47B49" />
          <circle cx="166" cy="242" r="2.5" fill="#C47B49" />
          {/* Bean 1 */}
          <path
            d="M 144 240 C 141 237, 146 233, 149 237 C 152 241, 147 245, 144 240 Z"
            fill="#3D2314"
          />
          {/* Bean 2 */}
          <path
            d="M 156 240 C 153 237, 158 233, 161 237 C 164 241, 159 245, 156 240 Z"
            fill="#3D2314"
          />
        </g>

        {/* Curved Slogan at Bottom: CAFÉ QUE TE ABRAZA */}
        {showSlogan && (
          <>
            <path id="sloganPath" d="M 70 248 A 100 100 0 0 0 230 248" fill="none" />
            <text fill="#3D2314" style={{ fontFamily: '"Montserrat", sans-serif', fontSize: '10.5px', fontWeight: '600', letterSpacing: '3.5px' }}>
              <textPath href="#sloganPath" startOffset="50%" textAnchor="middle">
                • CAFÉ QUE TE ABRAZA •
              </textPath>
            </text>
          </>
        )}
      </svg>
    </div>
  );
};
