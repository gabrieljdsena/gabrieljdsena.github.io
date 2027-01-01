const C = {
  plum: '#2b1230',
  plumLight: '#4a2652',
  coral: '#ff6d4a',
  coralDark: '#d94a2e',
  blush: '#ffe6dc',
  teal: '#17616e',
  sun: '#ffd27a',
}

const bars = [22, 40, 30, 58, 46, 70, 36, 54, 64, 42, 26, 50, 34, 60, 44, 28]
const cables = [0, 1, 2, 3, 4, 5, 6]

/* Light comes from the window on the left; shadows fall to the right. */
export function DeskScene({ label }) {
  return (
    <svg className="scene" viewBox="0 0 760 560" role="img" aria-label={label}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#57a9b8" />
          <stop offset="1" stopColor="#ffe2b0" />
        </linearGradient>
        <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#26818d" />
          <stop offset="1" stopColor={C.teal} />
        </linearGradient>
        <clipPath id="pane"><rect x="40" y="36" width="352" height="352" rx="6" /></clipPath>
      </defs>

      {/* window */}
      <rect x="40" y="36" width="380" height="380" rx="10" fill={C.coralDark} />
      <rect x="24" y="20" width="384" height="384" rx="12" fill={C.blush} />
      <g clipPath="url(#pane)">
        <rect x="40" y="36" width="352" height="352" fill="url(#sky)" />
        <circle cx="292" cy="196" r="44" fill="#fff3d6" />
        <path d="M60 104q16-22 38-10 14-20 36-4 22-4 26 14z" fill="#d8eeec" />
        <path d="M40 272h26v-30h30v18h24v-44h22v40h30v-22h26v32h34v-50h10v-18h6v18h10v40h30v-24h34v36h26v-20h44v150H40z" fill="#8fbfc0" />
        <path d="M40 316h34v-36h34v26h40v-20h24v34h60v-28h30v22h34v-40h34v34h62v90H40z" fill="#4f8f9a" />
        {/* cable-stayed bridge with its X-shaped tower */}
        <g stroke="#fff3d6" strokeWidth="1.8">
          {cables.map((i) => (
            <g key={i}>
              <path d={`M${178 - i * 2} ${136 + i * 12}L${52 + i * 15} 338`} />
              <path d={`M${222 + i * 2} ${136 + i * 12}L${382 - i * 18} 338`} />
            </g>
          ))}
        </g>
        <path d="M172 128Q204 236 250 352M228 128Q196 236 150 352" fill="none" stroke={C.plum} strokeWidth="13" />
        <path d="M168 128Q200 236 246 352" fill="none" stroke={C.plumLight} strokeWidth="4" />
        <path d="M40 336q176-14 352 0v14q-176-14-352 0z" fill={C.plum} />
        <path d="M40 360h352v30H40z" fill={C.teal} />
      </g>
      <path d="M211 36h10v352h-10z" fill={C.blush} />
      <path d="M12 396h410v20H12z" fill="#fff6f1" />
      <path d="M12 416h410v8H12z" fill={C.coralDark} />

      {/* headset on its stand */}
      <path d="M118 514h86l18 8h-86z" fill={C.coralDark} />
      <rect x="146" y="376" width="11" height="140" fill={C.plum} />
      <rect x="112" y="508" width="80" height="12" rx="6" fill={C.plum} />
      <path d="M96 440v-16a56 56 0 0 1 112 0v16" fill="none" stroke={C.plum} strokeWidth="14" />
      <path d="M93 436v-14a58 58 0 0 1 50-55" fill="none" stroke={C.plumLight} strokeWidth="4" />
      <rect x="78" y="428" width="32" height="58" rx="15" fill={C.sun} />
      <rect x="194" y="428" width="32" height="58" rx="15" fill={C.sun} />
      <path d="M210 428a15 15 0 0 1 16 15v28a15 15 0 0 1-16 15z" fill="#e0a445" />
      <path d="M94 484q4 26 40 20" fill="none" stroke={C.plum} strokeWidth="5" />
      <rect x="128" y="496" width="24" height="13" rx="6" fill={C.plum} />

      {/* monitor */}
      <path d="M414 514h150l30 8H440z" fill={C.coralDark} />
      <path d="M454 430h62l8 80h-78z" fill={C.plumLight} />
      <path d="M492 430h24l8 80h-26z" fill="#3a1b41" />
      <rect x="404" y="506" width="162" height="14" rx="7" fill={C.plum} />
      <rect x="300" y="196" width="370" height="248" rx="14" fill={C.coralDark} />
      <rect x="288" y="184" width="370" height="252" rx="14" fill={C.plum} />
      <rect x="302" y="198" width="342" height="212" rx="5" fill="url(#screen)" />
      <rect x="326" y="222" width="96" height="96" rx="6" fill={C.coral} />
      <circle cx="374" cy="262" r="21" fill={C.sun} />
      <path d="M344 238q2 50 30 50t30-50" fill="none" stroke={C.plum} strokeWidth="8" strokeLinecap="round" />
      <path d="M374 288v18" stroke={C.plum} strokeWidth="8" strokeLinecap="round" />
      <rect x="442" y="228" width="146" height="14" rx="7" fill="#fff6f1" />
      <rect x="442" y="252" width="96" height="9" rx="4.5" fill="#a9d3d3" />
      <circle cx="456" cy="296" r="18" fill={C.sun} />
      <path d="M451 287v18l14-9z" fill={C.plum} />
      <path d="M492 289v14l-10-7zM500 289v14l-10-7zM512 289v14l10-7zM504 289v14l10-7z" fill="#a9d3d3" />
      <g fill={C.blush}>
        {bars.map((h, i) => (
          <rect key={i} className="bar" style={{ animationDelay: `${(i % 5) * -0.37}s` }} x={326 + i * 18.7} y={398 - h * 0.85} width="11" height={h * 0.85} rx="3" />
        ))}
      </g>

      {/* home server */}
      <path d="M736 520V336l16 12v174z" fill={C.coralDark} />
      <rect x="622" y="322" width="114" height="198" rx="8" fill={C.plum} />
      <path d="M622 330a8 8 0 0 1 8-8h98a8 8 0 0 1 8 8v4H622z" fill={C.plumLight} />
      {[344, 400, 456].map((y, i) => (
        <g key={y}>
          <rect x="632" y={y} width="94" height="46" rx="4" fill={C.plumLight} />
          <path d={`M632 ${y + 4}a4 4 0 0 1 4-4h86a4 4 0 0 1 4 4z`} fill="#714a78" />
          <circle cx="645" cy={y + 16} r="4.5" fill={i === 1 ? C.sun : '#7fe0cf'} />
          <circle cx="659" cy={y + 16} r="4.5" fill="#7fe0cf" />
          <path d={`M642 ${y + 32}h40M694 ${y + 14}h22M694 ${y + 23}h22M694 ${y + 32}h22`} stroke={C.plum} strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <path d="M646 322l-14-44M712 322l14-44" stroke={C.plum} strokeWidth="5" strokeLinecap="round" />

      {/* mug */}
      <path d="M278 514h54l16 8h-60z" fill={C.coralDark} />
      <path d="M322 474h10a13 13 0 0 1 0 28h-12" fill="none" stroke="#e9c3b5" strokeWidth="8" />
      <path d="M270 462h54v46a12 12 0 0 1-12 12h-30a12 12 0 0 1-12-12z" fill="#fff6f1" />
      <path d="M306 462h18v46a12 12 0 0 1-12 12h-10z" fill="#e9c3b5" />

      {/* desk */}
      <rect x="-3000" y="520" width="6760" height="41" fill={C.plum} />
    </svg>
  )
}

function Wave({ x, y, w, n, h }) {
  const step = w / n
  return Array.from({ length: n }, (_, i) => {
    const bh = (bars[i % bars.length] / 70) * h
    return <rect key={i} x={x + i * step} y={y - bh / 2} width={step * 0.55} height={bh} rx={step * 0.2} />
  })
}

export function Devices({ label }) {
  return (
    <svg className="devices" viewBox="0 0 560 340" role="img" aria-label={label}>
      {/* browser */}
      <rect x="216" y="18" width="326" height="222" rx="12" fill="#1a0a1e" />
      <rect x="204" y="8" width="326" height="222" rx="12" fill={C.blush} />
      <path d="M204 20a12 12 0 0 1 12-12h302a12 12 0 0 1 12 12v20H204z" fill={C.sun} />
      <circle cx="222" cy="24" r="5" fill={C.coralDark} />
      <circle cx="239" cy="24" r="5" fill={C.coralDark} />
      <rect x="262" y="16" width="250" height="16" rx="8" fill="#fff6f1" />
      <g fill={C.coral}><Wave x={312} y={124} w={196} n={14} h={110} /></g>
      {/* laptop */}
      <rect x="24" y="92" width="290" height="192" rx="12" fill="#1a0a1e" />
      <rect x="32" y="100" width="274" height="176" rx="6" fill={C.teal} />
      <path d="M32 106a6 6 0 0 1 6-6h120L82 276H38a6 6 0 0 1-6-6z" fill="#26818d" />
      <g fill={C.blush}><Wave x={54} y={188} w={232} n={16} h={112} /></g>
      <path d="M0 284h338v10a16 16 0 0 1-16 16H16a16 16 0 0 1-16-16z" fill="#a98bb0" />
      <path d="M0 284h338v6H0z" fill="#d9c3dd" />
      {/* phone */}
      <rect x="402" y="120" width="112" height="208" rx="18" fill="#1a0a1e" />
      <rect x="394" y="114" width="112" height="208" rx="18" fill="#d9c3dd" />
      <rect x="400" y="120" width="100" height="196" rx="13" fill={C.coral} />
      <rect x="434" y="127" width="32" height="7" rx="3.5" fill={C.plum} />
      <g fill={C.plum}><Wave x={414} y={204} w={76} n={7} h={88} /></g>
      <circle cx="450" cy="284" r="14" fill={C.sun} />
      <path d="M446 277v14l11-7z" fill={C.plum} />
    </svg>
  )
}
