export default function PremiumSupportDiagram() {
  const paths = [
    "M300 140V166Q300 180 286 180H104Q90 180 90 194V220",
    "M300 140V220",
    "M300 140V166Q300 180 314 180H496Q510 180 510 194V220"
  ];

  return (
    <svg
      className="premium-support-diagram"
      viewBox="0 10 600 340"
      role="img"
      aria-label="AI support team providing monitoring, technical support and continuous improvement"
    >
      <defs>
        <radialGradient id="psd-glow">
          <stop stopColor="#6559c3" stopOpacity=".3" />
          <stop offset="1" stopColor="#6559c3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="300" cy="185" rx="290" ry="180"
        fill="url(#psd-glow)" />

      <g fontFamily="inherit">

        {/* Support team */}

        <rect x="175" y="25" width="250" height="115"
          rx="14" fill="#332947" stroke="#a897ee"
          strokeWidth="1.5" />

        <g fill="none" stroke="#d4c7ff"
          strokeWidth="1.8" strokeLinecap="round">
          <circle cx="300" cy="52" r="10" />
          <path d="M281 82V78Q281 65 300 65Q319 65 319 78V82" />
          <circle cx="274" cy="57" r="7" />
          <circle cx="326" cy="57" r="7" />
          <path d="M260 79V75Q260 66 274 66M340 79V75Q340 66 326 66" />
        </g>

        <text x="300" y="106" fill="#ffffff"
          fontSize="23" textAnchor="middle">
          AI support team
        </text>

        <text x="300" y="125" fill="#ded5f5"
          fontSize="15" textAnchor="middle">
          People behind your AI
        </text>

        {/* Connections */}

        <g fill="none" stroke="#8571bb" strokeWidth="1.5">
          {paths.map((path, i) => (
            <path key={i} d={path} />
          ))}
        </g>

        {/* Animated particles */}

        <g fill="#ffac77" className="psd-particles">
          {paths.map((path, i) => (
            <circle key={i} r="4">
              <animateMotion
                path={path}
                dur={i === 1 ? "4s" : "6s"}
                begin={`${i}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}
        </g>

        {/* Responsibility cards */}

        <g fill="#29243a" stroke="#8571bb">
          <rect x="5" y="220" width="170" height="115" rx="12" />
          <rect x="215" y="220" width="170" height="115" rx="12" />
          <rect x="425" y="220" width="170" height="115" rx="12" />
        </g>

        {/* Monitoring icon */}

        <g fill="none" stroke="#c5b5ff"
          strokeWidth="1.8" strokeLinecap="round"
          strokeLinejoin="round">

          <rect x="68" y="238" width="44" height="32" rx="4" />
          <path d="M74 254H81L86 245L94 263L100 254H106M90 270V277M79 277H101" />

          {/* Technical support icon */}

          <path d="M283 259V252A17 17 0 0 1 317 252V259" />
          <rect x="278" y="251" width="10" height="18" rx="4" />
          <rect x="312" y="251" width="10" height="18" rx="4" />
          <path d="M317 269Q317 278 301 278" />

          {/* Continuous improvement icon */}

          <path d="M490 275V240M490 275H532M497 264L508 253L517 259L532 240M521 240H532V251" />
        </g>

        <g fill="#ffffff" fontSize="18" textAnchor="middle">
          <text x="90" y="306">Monitoring</text>
          <text x="300" y="306">Technical support</text>
          <text x="510" y="298">Continuous</text>
          <text x="510" y="319">improvement</text>
        </g>

      </g>
    </svg>
  );
}
