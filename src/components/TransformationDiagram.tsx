export default function TransformationDiagram() {
  const steps = [
    { x: 15, y: 215, n: "01", title: "Interact", sub: "Individual tasks" },
    { x: 193, y: 145, n: "02", title: "Delegate", sub: "Recurring responsibilities" },
    { x: 371, y: 75, n: "03", title: "Assign", sub: "Operational roles" }
  ];

  return (
    <svg
      className="hero-transformation-diagram"
      viewBox="0 0 540 365"
      role="img"
      aria-label="Progress from individual tasks to recurring responsibilities and operational roles"
    >
      <defs>
        <radialGradient id="journey-ambient">
          <stop stopColor="#6559c3" stopOpacity=".4" />
          <stop offset="1" stopColor="#6559c3" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="journey-rise" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop stopColor="#a397ef" />
          <stop offset=".6" stopColor="#fa806b" />
          <stop offset="1" stopColor="#ffab50" />
        </linearGradient>

        <linearGradient id="journey-glass" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop stopColor="#494064" />
          <stop offset="1" stopColor="#1c1c2b" stopOpacity=".5" />
        </linearGradient>

        <linearGradient id="journey-border" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop stopColor="#a397ef" stopOpacity=".65" />
          <stop offset="1" stopColor="#a397ef" stopOpacity=".06" />
        </linearGradient>
      </defs>

      <ellipse cx="285" cy="210" rx="265" ry="190"
        fill="url(#journey-ambient)" />

      {[110, 170, 230, 290, 350].map(y => (
        <path key={y} d={`M25 ${y}H515`}
          stroke="#a397ef" strokeOpacity=".07" />
      ))}

      <path
        d="M92 174C181 174 181 104 270 104C359 104 359 34 448 34"
        stroke="url(#journey-rise)"
        strokeWidth="12"
        strokeOpacity=".06"
        fill="none"
      />

      <path
        className="journey-progress-line"
        d="M92 174C181 174 181 104 270 104C359 104 359 34 448 34"
        stroke="url(#journey-rise)"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        pathLength="1"
      />

      {[
        { x: 92, y: 174 },
        { x: 270, y: 104 },
        { x: 448, y: 34 }
      ].map((p, i) => (
        <g key={i} className={`journey-point journey-point-${i}`}>
          <circle cx={p.x} cy={p.y} r="12"
            fill={i === 2 ? "#ffab50" : "#a397ef"}
            opacity=".12" />
          <circle cx={p.x} cy={p.y} r="4"
            fill={["#bfb3ff", "#fa9b9b", "#ffab50"][i]} />
        </g>
      ))}

      {steps.map((s, i) => (
        <g key={s.n} className={`journey-platform journey-platform-${i}`}>
          <rect x={s.x} y={s.y} width="154"
            height={350 - s.y} rx="12"
            fill="url(#journey-glass)"
            stroke="url(#journey-border)" />
          <rect
            className={`journey-highlight journey-highlight-${i}`}
            x={s.x}
            y={s.y}
            width="154"
            height={350 - s.y}
            rx="12"
            fill="#a397ef"
            fillOpacity=".13"
            stroke="#cbbaff"
            strokeWidth="1.6"
          >
            <animate
              attributeName="opacity"
              dur="6s"
              repeatCount="indefinite"
              values={[
                "1;1;0;0;0;0",
                "0;0;1;1;0;0",
                "0;0;0;0;1;1"
              ][i]}
              keyTimes="0;0.2;0.4;0.6;0.8;1"
              calcMode="linear"
            />
          </rect>


          <rect x={s.x + 56} y={s.y + 17}
            width="42" height="42" rx="12"
            fill="#a397ef" fillOpacity=".12"
            stroke="#a397ef" strokeOpacity=".25" />

          <g transform={`translate(${s.x + 65},${s.y + 26})`}
            stroke="#d4caff" strokeWidth="1.5"
            strokeLinecap="round" strokeLinejoin="round" fill="none">

            {i === 0 ? (
              <>
                <path d="M21 11a9 9 0 0 1-9 9 10 10 0 0 1-4-.8L3 21l1.8-5A9 9 0 1 1 21 11Z" />
                <path d="M8 11h8m-8 4h5" />
              </>
            ) : i === 1 ? (
              <>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l4 2M3 3v5h5" />
              </>
            ) : (
              <>
                <rect x="8" y="2" width="8" height="6" rx="1.5" />
                <rect x="1" y="16" width="8" height="6" rx="1.5" />
                <rect x="15" y="16" width="8" height="6" rx="1.5" />
                <path d="M12 8v4H5v4m7-4h7v4" />
              </>
            )}
          </g>

          

          <text x={s.x + 77} y={s.y + 88}
            textAnchor="middle" fill="#fff"
            fontSize="21" fontWeight="500">
            {s.title}
          </text>

          <text x={s.x + 77} y={s.y + 110}
            textAnchor="middle" fill="#c6bedf"
            fontSize="10.5">
            {s.sub}
          </text>

          {Array.from({ length: i }).map((_, j) => (
            <g key={j}>
              <rect x={s.x + 25} y={s.y + 140 + j * 30}
                width="104" height="22" rx="5"
                fill="#a397ef" fillOpacity=".07"
                stroke="#a397ef" strokeOpacity=".13" />
              <circle cx={s.x + 37} cy={s.y + 151 + j * 30}
                r="3" fill="#a397ef" />
              <path d={`M${s.x + 48} ${s.y + 151 + j * 30}h65`}
                stroke="#a397ef" strokeOpacity=".35"
                strokeWidth="2" strokeLinecap="round" />
            </g>
          ))}
        </g>
      ))}

      

      

      
    
      <g className="journey-traveller">
        <circle r="17" fill="#ffab70" opacity=".08" />
        <circle r="10" fill="#ffab70" opacity=".18" />
        <circle r="5" fill="#ffbd8b" />
        <circle r="2" fill="#fff5e8" />

        <animateMotion
          dur="6s"
          repeatCount="indefinite"
          path="M92 174C181 174 181 104 270 104C359 104 359 34 448 34"
          keyPoints="0;0;0.5;0.5;1;1"
          keyTimes="0;0.2;0.4;0.6;0.8;1"
          calcMode="linear"
        />
      </g>

    </svg>
  );
}
