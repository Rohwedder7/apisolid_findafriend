/* Pet illustration group — approximated from Figma vectors */
export function PetsIllustration({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 592 305" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* White rounded card */}
        <rect width="592" height="305" rx="30" fill="white" />

        {/* Dog 1 - orange/tan (left) */}
        <g transform="translate(30, 38)">
          {/* body */}
          <ellipse cx="50" cy="130" rx="38" ry="65" fill="#fff3db"/>
          {/* head */}
          <ellipse cx="50" cy="60" rx="30" ry="28" fill="#fff3db"/>
          {/* ears */}
          <ellipse cx="28" cy="44" rx="12" ry="20" fill="#fa9700" transform="rotate(-15 28 44)"/>
          <ellipse cx="72" cy="44" rx="12" ry="20" fill="#fa9700" transform="rotate(15 72 44)"/>
          {/* nose */}
          <ellipse cx="50" cy="73" rx="8" ry="6" fill="#593a42"/>
          {/* eyes */}
          <circle cx="38" cy="57" r="4" fill="#593a42"/>
          <circle cx="62" cy="57" r="4" fill="#593a42"/>
          {/* legs */}
          <rect x="25" y="175" width="16" height="50" rx="8" fill="#fa9700"/>
          <rect x="59" y="175" width="16" height="50" rx="8" fill="#fa9700"/>
          {/* tail */}
          <path d="M88 150 Q120 110 105 80" stroke="#fa9700" strokeWidth="14" strokeLinecap="round" fill="none"/>
        </g>

        {/* Dog 2 - dark (center-left) */}
        <g transform="translate(130, 75)">
          <ellipse cx="45" cy="100" rx="32" ry="55" fill="#593a42"/>
          <ellipse cx="45" cy="48" rx="26" ry="24" fill="#593a42"/>
          {/* ears pointy */}
          <polygon points="22,30 10,0 34,24" fill="#352328"/>
          <polygon points="68,30 80,0 56,24" fill="#352328"/>
          <ellipse cx="45" cy="60" rx="7" ry="5" fill="#352328"/>
          <circle cx="34" cy="44" r="4" fill="#191113"/>
          <circle cx="56" cy="44" r="4" fill="#191113"/>
          {/* face light patch */}
          <ellipse cx="45" cy="56" rx="14" ry="10" fill="#feb8ac"/>
          <rect x="20" y="140" width="14" height="45" rx="7" fill="#352328"/>
          <rect x="55" y="140" width="14" height="45" rx="7" fill="#352328"/>
        </g>

        {/* Cat - orange (center) */}
        <g transform="translate(220, 55)">
          <ellipse cx="50" cy="115" rx="35" ry="58" fill="#fff3db"/>
          <ellipse cx="50" cy="58" rx="28" ry="26" fill="#fff3db"/>
          {/* cat ears */}
          <polygon points="24,38 16,10 38,32" fill="#fa9700"/>
          <polygon points="76,38 84,10 62,32" fill="#fa9700"/>
          <ellipse cx="50" cy="70" rx="7" ry="5" fill="#593a42"/>
          <circle cx="36" cy="53" r="4" fill="#593a42"/>
          <circle cx="64" cy="53" r="4" fill="#593a42"/>
          {/* stripes */}
          <path d="M35 85 Q50 80 65 85" stroke="#ff9e10" strokeWidth="3" fill="none"/>
          <path d="M32 95 Q50 90 68 95" stroke="#ff9e10" strokeWidth="3" fill="none"/>
          <rect x="27" y="158" width="14" height="48" rx="7" fill="#fa9700"/>
          <rect x="58" y="158" width="14" height="48" rx="7" fill="#fa9700"/>
          {/* tail */}
          <path d="M85 155 Q130 130 125 90 Q120 70 135 55" stroke="#fa9700" strokeWidth="12" strokeLinecap="round" fill="none"/>
        </g>

        {/* Dog 3 - tan big (center-right) */}
        <g transform="translate(320, 10)">
          <ellipse cx="65" cy="155" rx="50" ry="100" fill="#fff3db"/>
          <ellipse cx="65" cy="50" rx="42" ry="38" fill="#fff3db"/>
          {/* floppy ears */}
          <ellipse cx="28" cy="55" rx="16" ry="35" fill="#efdcbd" transform="rotate(-10 28 55)"/>
          <ellipse cx="102" cy="55" rx="16" ry="35" fill="#efdcbd" transform="rotate(10 102 55)"/>
          <ellipse cx="65" cy="65" rx="12" ry="9" fill="#593a42"/>
          <circle cx="48" cy="44" r="6" fill="#593a42"/>
          <circle cx="82" cy="44" r="6" fill="#593a42"/>
          <ellipse cx="65" cy="60" rx="18" ry="12" fill="#feb8ac"/>
          <rect x="35" y="235" width="20" height="58" rx="10" fill="#fff3db"/>
          <rect x="74" y="235" width="20" height="58" rx="10" fill="#fff3db"/>
          {/* tongue */}
          <ellipse cx="65" cy="78" rx="8" ry="10" fill="#fc8686"/>
        </g>

        {/* Dog 4 - orange/red (right) */}
        <g transform="translate(440, 70)">
          <ellipse cx="55" cy="110" rx="42" ry="70" fill="#ff740c"/>
          <ellipse cx="55" cy="45" rx="35" ry="32" fill="#ff740c"/>
          <ellipse cx="28" cy="36" rx="14" ry="24" fill="#ed4714" transform="rotate(-20 28 36)"/>
          <ellipse cx="82" cy="36" rx="14" ry="24" fill="#ed4714" transform="rotate(20 82 36)"/>
          <ellipse cx="55" cy="58" rx="10" ry="8" fill="#593a42"/>
          <circle cx="40" cy="38" r="5" fill="#593a42"/>
          <circle cx="70" cy="38" r="5" fill="#593a42"/>
          <ellipse cx="55" cy="53" rx="14" ry="9" fill="#fff3db"/>
          <rect x="28" y="160" width="17" height="48" rx="8" fill="#ed4714"/>
          <rect x="64" y="160" width="17" height="48" rx="ed4714"/>
          <rect x="64" y="160" width="17" height="48" rx="8" fill="#ed4714"/>
        </g>

        {/* Small white dog (far right, small) */}
        <g transform="translate(510, 120)">
          <ellipse cx="35" cy="80" rx="28" ry="45" fill="#fff3db"/>
          <ellipse cx="35" cy="35" rx="22" ry="20" fill="#fff3db"/>
          <ellipse cx="20" cy="26" rx="9" ry="16" fill="#efdcbd" transform="rotate(-15 20 26)"/>
          <ellipse cx="50" cy="26" rx="9" ry="16" fill="#efdcbd" transform="rotate(15 50 26)"/>
          <ellipse cx="35" cy="44" rx="7" ry="5" fill="#593a42"/>
          <circle cx="26" cy="29" r="3" fill="#593a42"/>
          <circle cx="44" cy="29" r="3" fill="#593a42"/>
        </g>
      </svg>
    </div>
  )
}
