export default function CustomAgentDiagram() {
  const skills = [
    ["Industry", "knowledge"],
    ["Business rules", "& policies"],
    ["Decision-making", "methodologies"],
    ["Systems", "& tools"]
  ];

  const cycleDuration = 18;

  const cyclePath =
    "M396 194 H412 Q424 194 424 182 V117 Q424 105 436 105 H539 V326 Q539 338 527 338 H424 Q412 338 412 326 V289 Q412 277 400 277 H396";

  const highlightTimes = [
    [0.194, 0.208, 0.368, 0.382],
    [0.421, 0.435, 0.526, 0.540],
    [0.579, 0.593, 0.684, 0.698],
    [0.737, 0.751, 0.918, 0.932]
  ];

  const reinforcement = [
    ["Execute tasks", "Operational experience"],
    ["Evaluate outcomes", "Quality & accuracy"],
    ["Collect feedback", "Human expertise"],
    ["Reinforce skills", "Validated improvements"]
  ];

  return (
    <svg
      className="custom-agent-diagram"
      viewBox="0 0 640 480"
      role="img"
      aria-label="Custom AI agent with specialised skills and continuous reinforcement"
    >
      <defs>
        <radialGradient id="cad-glow">
          <stop stopColor="#6559c3" stopOpacity=".25" />
          <stop offset="1" stopColor="#6559c3" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="cad-agent" x2="1" y2="1">
          <stop stopColor="#3b3059" />
          <stop offset="1" stopColor="#211e30" />
        </linearGradient>

        <clipPath id="cad-avatar">
          <circle cx="321" cy="210" r="44" />
        </clipPath>

        <marker
          id="cad-arrow"
          markerWidth="7"
          markerHeight="7"
          refX="5"
          refY="3"
          orient="auto"
        >
          <path
            d="M0 0L6 3L0 6"
            fill="none"
            stroke="#9580d4"
          />
        </marker>
      </defs>

      <ellipse
        cx="320" cy="240"
        rx="310" ry="230"
        fill="url(#cad-glow)"
      />

      <g fontFamily="inherit">

        <g
          fill="#b9a7f3"
          fontSize="12"
          letterSpacing="2"
          textAnchor="middle"
        >
          <text x="98" y="46">SKILLS</text>
          <text x="539" y="46">REINFORCEMENT</text>
        </g>

        {skills.map(([title, subtitle], i) => {
          const y = 77 + i * 78;
          const target = 208 + i * 21;

          return (
            <g key={title}>
              <path
                id={`cad-skill-${i}`}
                d={`M180 ${y + 27} C220 ${y + 27} 211 ${target} 246 ${target}`}
                fill="none"
                stroke="#7764ac"
                strokeWidth="1.5"
                strokeDasharray="4 5"
              />

              <rect
                x="16" y={y}
                width="164" height="54"
                rx="9"
                fill="#242033"
                stroke="#514568"
              />

              <rect
                x="28" y={y + 15}
                width="24" height="24"
                rx="6"
                fill="#3c3057"
              />

              <path
                d={`M34 ${y + 27} l4 4 l8 -9`}
                fill="none"
                stroke="#c5b5ff"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <text
                x="62" y={y + 23}
                fill="#eee9fa"
                fontSize="12"
              >
                {title}
              </text>

              <text
                x="62" y={y + 39}
                fill="#bcb3d0"
                fontSize="11"
              >
                {subtitle}
              </text>

              <circle
                r="3"
                fill="#ffac77"
                className="cad-particle"
              >
                <animateMotion
                  dur="3s"
                  begin={`${i * .7}s`}
                  repeatCount="indefinite"
                >
                  <mpath href={`#cad-skill-${i}`} />
                </animateMotion>
              </circle>
            </g>
          );
        })}

        {/* Central custom agent */}

        <rect
          x="246" y="145"
          width="150" height="185"
          rx="20"
          fill="url(#cad-agent)"
          stroke="#a897ee"
          strokeWidth="1.5"
        />

        <circle
          cx="321" cy="210" r="48"
          fill="#51426e"
          stroke="#8571bb"
        />

        <image
          href="/iris.png"
          x="277" y="166"
          width="88" height="88"
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#cad-avatar)"
        />

        <g
          fill="#ffffff"
          fontSize="15"
          fontWeight="600"
          textAnchor="middle"
        >
          <text x="321" y="277">Your custom</text>
          <text x="321" y="296">AI agent</text>
        </g>

        <circle
          cx="321" cy="313" r="3"
          fill="#8bd4b0"
        />

        {/* Reinforcement cycle */}

        <g
          fill="none"
          stroke="#9580d4"
          strokeWidth="1.5"
          markerEnd="url(#cad-arrow)"
        >
          <path id="cad-execute" d="M396 194Q424 194 424 105H454" />
          <path d="M539 131V155" />
          <path d="M539 209V233" />
          <path d="M539 287V311" />

          <path
            id="cad-feedback"
            d="M454 338H424Q412 338 412 309V277H397"
          />
        </g>

        
        <circle
          r="4"
          fill="#ffac77"
          className="cad-particle cad-cycle-particle"
        >
          <animateMotion
            dur={`${cycleDuration}s`}
            repeatCount="indefinite"
            calcMode="linear"
            keyTimes="0;0.194;0.382;0.421;0.540;0.579;0.698;0.737;0.932;1"
            keyPoints="0;0.258;0.429;0.466;0.549;0.586;0.669;0.706;0.955;1"
            path={cyclePath}
          />
        </circle>

        {reinforcement.map(([title, subtitle], i) => {
          const y = 77 + i * 78;

          return (
            <g key={title}>
              <rect
                x="454" y={y}
                width="170" height="54"
                rx="9"
                fill="#282237"
                stroke="#625486"
                className="cad-synced-step"
              >
                <animate
                  attributeName="fill"
                  values="#282237;#282237;#50406a;#50406a;#282237;#282237"
                  keyTimes={[0, ...highlightTimes[i], 1].join(";")}
                  dur={`${cycleDuration}s`}
                  repeatCount="indefinite"
                  calcMode="spline"
                  keySplines="0 0 1 1;0.4 0 0.2 1;0 0 1 1;0.4 0 0.2 1;0 0 1 1"
                />
                <animate
                  attributeName="stroke"
                  values="#625486;#625486;#ffac77;#ffac77;#625486;#625486"
                  keyTimes={[0, ...highlightTimes[i], 1].join(";")}
                  dur={`${cycleDuration}s`}
                  repeatCount="indefinite"
                  calcMode="spline"
                  keySplines="0 0 1 1;0.4 0 0.2 1;0 0 1 1;0.4 0 0.2 1;0 0 1 1"
                />
              </rect>

              <text
                x="468" y={y + 23}
                fill="#b9a7f3"
                fontSize="12"
              >
                {`0${i + 1}`}
              </text>

              <text
                x="494" y={y + 23}
                fill="#eee9fa"
                fontSize="12"
              >
                {title}
              </text>

              <text
                x="494" y={y + 39}
                fill="#a49bb9"
                fontSize="10"
              >
                {subtitle}
              </text>
            </g>
          );
        })}

        

        
        

        
        {/* Sequential reinforcement cycle */}

        

        {/* Continuous improvement */}

        <path
          d="M98 385V403H539V385"
          fill="none"
          stroke="#625486"
          strokeDasharray="3 5"
        />

        <rect
          x="183" y="388"
          width="274" height="32"
          rx="16"
          fill="#30263f"
          stroke="#625486"
        />

        <text
          x="320" y="408"
          fill="#c5b5ff"
          fontSize="12"
          textAnchor="middle"
        >
          Continuous improvement
        </text>

        <text
          x="320" y="449"
          fill="#9e94b4"
          fontSize="11"
          textAnchor="middle"
          letterSpacing=".6"
        >
          YOUR EXPERTISE. YOUR WAY OF WORKING.
        </text>

      </g>
    </svg>
  );
}
