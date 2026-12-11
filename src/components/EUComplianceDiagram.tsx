export default function EUComplianceDiagram() {
  return (
    <svg
      className="eu-compliance-diagram"
      viewBox="0 10 600 430"
      role="img"
      aria-label="AI governance through human oversight, risk management and traceability"
    >
      <defs>
        <radialGradient id="euc-glow">
          <stop stopColor="#6559c3" stopOpacity=".3" />
          <stop offset="1" stopColor="#6559c3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="300" cy="235" rx="290" ry="230"
        fill="url(#euc-glow)" />

      <g fontFamily="inherit">

        <text x="300" y="30" textAnchor="middle"
          fill="#c5b5ff" fontSize="16" letterSpacing="1.5">
          RESPONSIBLE AI
        </text>

        {/* Connections */}

        <g fill="none" stroke="#8571bb" strokeWidth="1.5">
          <path d="M300 120V190" />
          <path d="M160 337L235 250" />
          <path d="M440 337L365 250" />
        </g>

        {/* Animated information flow */}

        <g fill="#ffac77" className="euc-particles">
          <circle r="3.5">
            <animateMotion
              path="M300 120V190V120"
              dur="5s"
              repeatCount="indefinite"
            />
          </circle>

          <circle r="3.5">
            <animateMotion
              path="M160 337L235 250L160 337"
              dur="6s"
              repeatCount="indefinite"
            />
          </circle>

          <circle r="3.5">
            <animateMotion
              path="M440 337L365 250L440 337"
              dur="6s"
              begin="2s"
              repeatCount="indefinite"
            />
          </circle>
        </g>

        {/* Human oversight */}

        <rect x="190" y="50" width="220" height="70"
          rx="11" fill="#29243a" stroke="#8571bb" />

        <g transform="translate(210 71)"
          stroke="#c5b5ff" strokeWidth="1.7" fill="none">
          <circle cx="13" cy="7" r="6" />
          <path d="M1 27V23Q1 14 13 14Q25 14 25 23V27" />
        </g>

        <text x="250" y="80" fill="#ffffff" fontSize="18">
          Human oversight
        </text>

        <text x="250" y="101" fill="#ded5f5" fontSize="14">
          Control &amp; approval
        </text>

        {/* Central AI */}

        <rect x="235" y="190" width="130" height="105"
          rx="18" fill="#382d50" stroke="#a897ee"
          strokeWidth="1.5" />

        <g transform="translate(300 228)"
          fill="none" stroke="#d4c7ff" strokeWidth="2">
          <path d="M0-23L21-14V3Q21 17 0 27Q-21 17-21 3V-14Z" />
          <path d="M-9 0L-2 7L11-7"
            strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <text x="300" y="279" textAnchor="middle"
          fill="#ffffff" fontSize="20">
          Your AI
        </text>

        {/* Risk management */}

        <rect x="10" y="337" width="240" height="85"
          rx="11" fill="#29243a" stroke="#8571bb" />

        <g transform="translate(27 363)"
          stroke="#c5b5ff" strokeWidth="1.7" fill="none">
          <path d="M14 0L28 25H0Z" strokeLinejoin="round" />
          <path d="M14 8V16M14 20V21" strokeLinecap="round" />
        </g>

        <text x="68" y="373" fill="#ffffff" fontSize="18">
          Risk management
        </text>

        <text x="68" y="395" fill="#ded5f5" fontSize="14">
          Assess &amp; mitigate
        </text>

        {/* Traceability */}

        <rect x="350" y="337" width="240" height="85"
          rx="11" fill="#29243a" stroke="#8571bb" />

        <g transform="translate(370 362)"
          stroke="#c5b5ff" strokeWidth="1.7" fill="none">
          <rect width="24" height="30" rx="3" />
          <path d="M6 8H18M6 15H18M6 22H14" />
        </g>

        <text x="410" y="373" fill="#ffffff" fontSize="18">
          Traceability
        </text>

        <text x="410" y="395" fill="#ded5f5" fontSize="14">
          Document &amp; monitor
        </text>

      </g>
    </svg>
  );
}
