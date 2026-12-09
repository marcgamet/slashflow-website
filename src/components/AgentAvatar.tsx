export default function AgentAvatar() {
  return (
    <div className="agent-avatar">
      <svg viewBox="0 0 260 260"
        role="img" aria-label="AI agent avatar">
        <defs>
          <linearGradient id="robotBody"
            x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#f0edf9"/>
            <stop offset="1" stopColor="#9d96c4"/>
          </linearGradient>
          <linearGradient id="robotFace"
            x1="0" x2=".8" y1="0" y2="1">
            <stop stopColor="#373149"/>
            <stop offset="1" stopColor="#171522"/>
          </linearGradient>
        </defs>
        <circle cx="130" cy="130" r="104"
          fill="none" stroke="#fff" opacity=".1"/>
        <circle cx="130" cy="130" r="119"
          fill="none" stroke="#fff" opacity=".07"/>
        <ellipse cx="130" cy="264" rx="89" ry="78"
          fill="url(#robotBody)"/>
        <path d="M105 188V208Q130 230 155 208V188"
          fill="#b3a9d8"/>
        <rect x="50" y="105" width="24" height="49"
          rx="12" fill="#c4bce2"/>
        <rect x="186" y="105" width="24" height="49"
          rx="12" fill="#c4bce2"/>
        <rect x="64" y="57" width="132" height="140"
          rx="54" fill="url(#robotBody)"/>
        <rect x="77" y="83" width="106" height="94"
          rx="37" fill="url(#robotFace)"/>
        <rect x="97" y="113" width="15" height="23"
          rx="7.5" fill="#bfb2ff"/>
        <rect x="148" y="113" width="15" height="23"
          rx="7.5" fill="#bfb2ff"/>
        <path d="M117 149Q130 161 143 149"
          fill="none" stroke="#bfb2ff"
          strokeWidth="3" strokeLinecap="round"/>
        <path d="M130 57V38"
          stroke="#ded7f4" strokeWidth="5"
          strokeLinecap="round"/>
        <circle cx="130" cy="35" r="8" fill="#c6bbff"/>
        <rect x="115" y="225" width="30" height="30"
          rx="7" fill="#6559c3"/>
        <path d="M122 240L128 246L139 234"
          stroke="#fff" strokeWidth="2.5"
          fill="none" strokeLinecap="round"
          strokeLinejoin="round"/>
      </svg>
    </div>
  );
}
