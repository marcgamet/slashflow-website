export default function OfferingDiagram({
  type,
}: {
  type: "agents" | "custom";
}) {
  const id = `offering-glow-${type}`;

  return (
    <svg
      className="offering-diagram"
      viewBox="0 0 480 280"
      role="img"
      aria-label={type === "agents"
        ? "Access specialised AI agents"
        : "Build custom AI capabilities"}
    >
      <defs>
        <radialGradient id={id}>
          <stop stopColor="#6559c3" stopOpacity=".4" />
          <stop offset="1" stopColor="#6559c3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="480" height="280" fill="#191825" />
      <ellipse cx="240" cy="140" rx="240" ry="140"
        fill={`url(#${id})`} />

      {type === "agents" ? (
        <>
          <rect x="165" y="30" width="150" height="52"
            rx="12" fill="#38304f" stroke="#a397ef" />

          <text x="240" y="61" fill="white"
            fontSize="16" textAnchor="middle">
            Your team
          </text>

          {[75, 185, 295, 405].map((x, i) => (
            <g key={i}>
              <path d={`M240 82 V118 H${x} V152`}
                fill="none" stroke="#a397ef"
                strokeOpacity=".65" />

              <rect x={x-39} y="152" width="78"
                height="78" rx="12" fill="#302b46"
                stroke="#a397ef" strokeOpacity=".6" />

              <circle cx={x} cy="178" r="10"
                fill="none" stroke="#c7baff"
                strokeWidth="1.5" />

              <path
                d={`M${x-16} 209 Q${x-16} 192 ${x} 192 Q${x+16} 192 ${x+16} 209`}
                fill="none" stroke="#c7baff"
                strokeWidth="1.5" />

              <text x={x} y="250" fill="#bfc9ce"
                fontSize="12" textAnchor="middle">
                Agent 0{i+1}
              </text>
            </g>
          ))}

          <circle cx="240" cy="118" r="4"
            fill="#c7baff" />
        </>
      ) : (
        <>
          {["Your systems", "Your processes",
            "Your knowledge"].map((label, i) => {
              const y = 35 + i * 78;

              return (
                <g key={label}>
                  <rect x="25" y={y} width="137"
                    height="48" rx="9" fill="#302b46"
                    stroke="#a397ef" strokeOpacity=".5" />

                  <text x="93.5" y={y+29}
                    fill="#ddd5ff" fontSize="13"
                    textAnchor="middle">
                    {label}
                  </text>

                  <path
                    d={`M162 ${y+24} H190 V137 H214`}
                    fill="none" stroke="#a397ef"
                    strokeOpacity=".65" />
                </g>
              );
          })}

          <rect x="214" y="88" width="112" height="98"
            rx="14" fill="#43345a" stroke="#a397ef" />

          <path
            d="M270 101 L276 119 L294 125 L276 131 L270 149 L264 131 L246 125 L264 119 Z"
            fill="#c7baff" />

          <text x="270" y="169" fill="white"
            fontSize="12" textAnchor="middle">
            AI engineering
          </text>

          <path d="M326 137 H350"
            stroke="#faab80" strokeWidth="1.5" />

          <rect x="350" y="96" width="105" height="82"
            rx="12" fill="#453342" stroke="#faab80" />

          <text x="402.5" y="132" fill="#ffcfaf"
            fontSize="15" textAnchor="middle">
            Custom AI
          </text>

          <text x="402.5" y="150" fill="#ffcfaf"
            fontSize="11" textAnchor="middle">
            Capabilities
          </text>

          <text x="334" y="232" fill="#bfc9ce"
            fontSize="12" textAnchor="middle">
            Built around your business
          </text>
        </>
      )}
    </svg>
  );
}
