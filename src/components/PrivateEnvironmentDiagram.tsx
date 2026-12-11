export default function PrivateEnvironmentDiagram() {
  return (
    <svg
      className="private-environment-diagram"
      viewBox="30 25 540 240"
      role="img"
      aria-label="Dedicated AI instance securely connected to your business systems"
    >
      <defs>
        <radialGradient id="ped-glow">
          <stop stopColor="#6559c3" stopOpacity=".25" />
          <stop offset="1" stopColor="#6559c3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse
        cx="300" cy="145"
        rx="300" ry="145"
        fill="url(#ped-glow)"
      />

      <g fontFamily="inherit">

        <text
          x="300" y="67"
          fill="#c5b5ff"
          fontSize="16"
          letterSpacing="1.5"
          textAnchor="middle"
        >
          YOUR PRIVATE ENVIRONMENT
        </text>

        {/* Dedicated AI instance */}

        <rect
          x="55" y="100"
          width="185" height="140"
          rx="12"
          fill="#332947"
          stroke="#8571bb"
        />

        <g
          stroke="#c5b5ff"
          fill="none"
          strokeWidth="1.7"
        >
          <rect x="125" y="118" width="44" height="14" rx="3" />
          <rect x="125" y="137" width="44" height="14" rx="3" />
          <rect x="125" y="156" width="44" height="14" rx="3" />

          <path d="M132 125H137M132 144H137M132 163H137" />
        </g>

        <text
          x="147" y="195"
          textAnchor="middle"
          fontSize="19"
          fill="#ffffff"
        >
          Your AI instance
        </text>

        <text
          x="147" y="219"
          textAnchor="middle"
          fontSize="13"
          fill="#ded5f5"
        >
          Dedicated to your business
        </text>

        {/* Business systems */}

        <rect
          x="360" y="100"
          width="185" height="140"
          rx="12"
          fill="#29243a"
          stroke="#625486"
        />

        {["ERP", "WMS / TMS", "Business data"].map((label, i) => (
          <g key={label}>
            <rect
              x="380"
              y={117 + i * 38}
              width="145"
              height="29"
              rx="5"
              fill="#332947"
              stroke="#8571bb"
            />

            <text
              x="452.5"
              y={136 + i * 38}
              fill="#ffffff"
              fontSize="16"
              textAnchor="middle"
            >
              {label}
            </text>
          </g>
        ))}

        {/* Private connection */}

        <path
          d="M240 170H360"
          stroke="#a897ee"
          strokeWidth="2"
          fill="none"
        />

        <circle
          r="4"
          fill="#ffac77"
          className="ped-particle"
        >
          <animateMotion
            path="M240 170H360H240"
            dur="8s"
            repeatCount="indefinite"
            calcMode="spline"
            keyTimes="0;.5;1"
            keyPoints="0;.5;1"
            keySplines=".4 0 .6 1;.4 0 .6 1"
          />
        </circle>

        {/* Lock icon */}

        <rect
          x="282" y="152"
          width="36" height="36"
          rx="18"
          fill="#423457"
          stroke="#a897ee"
        />

        <g
          fill="none"
          stroke="#d4c7ff"
          strokeWidth="1.6"
        >
          <rect
            x="293" y="167"
            width="14" height="11"
            rx="2"
          />

          <path d="M295 167V162A5 5 0 0 1 305 162V167" />
        </g>

      </g>
    </svg>
  );
}
