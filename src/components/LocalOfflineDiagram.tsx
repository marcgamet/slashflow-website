export default function LocalOfflineDiagram() {
  return (
    <svg
      className="local-offline-diagram"
      viewBox="35 30 505 240"
      role="img"
      aria-label="Locally hosted AI model disconnected from the internet"
    >
      <defs>
        <radialGradient id="lod-glow">
          <stop stopColor="#6559c3" stopOpacity=".3" />
          <stop offset="1" stopColor="#6559c3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse
        cx="170" cy="170"
        rx="170" ry="165"
        fill="url(#lod-glow)"
      />

      <g fontFamily="inherit">

        <text
          x="170" y="52"
          textAnchor="middle"
          fill="#c5b5ff"
          fontSize="17"
          letterSpacing="0.5"
        >
          YOUR AI INFRASTRUCTURE
        </text>

        {/* Local AI infrastructure */}

        <rect
          x="45" y="75"
          width="250" height="185"
          rx="16"
          fill="#29243a"
          stroke="#8571bb"
          strokeWidth="1.5"
        />

        <g
          fill="#332947"
          stroke="#a897ee"
          strokeWidth="1.5"
        >
          <rect x="110" y="98" width="120" height="25" rx="5" />
          <rect x="110" y="130" width="120" height="25" rx="5" />
          <rect x="110" y="162" width="120" height="25" rx="5" />
        </g>

        <g fill="#a897ee">
          <circle cx="123" cy="110.5" r="3" />
          <circle cx="123" cy="142.5" r="3" />
          <circle cx="123" cy="174.5" r="3" />
        </g>

        <path
          d="M199 110H217M199 142H217M199 174H217"
          stroke="#8571bb"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <text
          x="170" y="218"
          fill="#ffffff"
          fontSize="25"
          textAnchor="middle"
        >
          AI model
        </text>

        <text
          x="170" y="240"
          fill="#c5b5ff"
          fontSize="18"
          textAnchor="middle"
        >
          Hosted locally
        </text>

        {/* Disconnected internet connection */}

        <path
          d="M295 167H426"
          stroke="#81798f"
          strokeWidth="1.5"
          strokeDasharray="5 6"
        />

        <circle
          cx="360" cy="167"
          r="18"
          fill="#39252e"
          stroke="#d48080"
        />

        <path
          d="M353 160L367 174M367 160L353 174"
          stroke="#ffaaaa"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Internet icon */}

        <g
          transform="translate(480 148)"
          stroke="#81798f"
          fill="none"
          strokeWidth="1.8"
        >
          <circle r="42" />
          <ellipse rx="20" ry="42" />
          <path d="M-42 0H42M-35-23H35M-35 23H35M0-42V42" />
        </g>

        <text
          x="480" y="215"
          textAnchor="middle"
          fontSize="24"
          fill="#ded5f5"
        >
          Internet
        </text>

        <text
          x="480" y="236"
          textAnchor="middle"
          fontSize="17"
          fill="#ffaaaa"
        >
          Disconnected
        </text>

      </g>
    </svg>
  );
}
