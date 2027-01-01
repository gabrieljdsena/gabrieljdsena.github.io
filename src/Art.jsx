/* ---------- Hero: a monolith taken apart and rebuilt as modules ---------- */

const U = 42
const project = (x, y, z) => [300 + (x - y) * 0.866 * U, 96 + (x + y) * 0.5 * U - z * U]
const points = (...corners) => corners.map((c) => project(...c).map((n) => n.toFixed(1)).join()).join(' ')

const tones = {
  old: ['#57524d', '#3b3734', '#2a2725'],
  hot: ['#ffa35c', '#ff7a1a', '#c4530a'],
  pale: ['#fff1e4', '#e9cdb6', '#b6957b'],
  slab: ['#2b2826', '#211f1d', '#191716'],
}

function Box({ x, y, z, w = 1, d = 1, h = 1, tone }) {
  const [top, left, right] = tones[tone]
  const X = x + w
  const Y = y + d
  const Z = z + h
  return (
    <g strokeLinejoin="round" strokeWidth="1">
      <polygon fill={left} stroke={left} points={points([x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z])} />
      <polygon fill={right} stroke={right} points={points([X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z])} />
      <polygon fill={top} stroke={top} points={points([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z])} />
    </g>
  )
}

function grid(size, heightAt) {
  const cells = []
  for (let x = 0; x < size; x++) {
    for (let y = 0; y < size; y++) {
      for (let z = 0; z < heightAt(x, y); z++) cells.push([x, y, z])
    }
  }
  return cells.sort((a, b) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2]))
}

// Heights per column: the old block is missing the pieces nearest the new one.
const oldBlock = grid(3, (x, y) => [[3, 3, 3], [2, 3, 3], [1, 2, 3]][x][y])
const newBlock = grid(3, (x, y) => [[3, 2, 1], [2, 1, 1], [1, 1, 0]][x][y])
const pale = new Set(['0,0,2', '1,1,0', '0,2,0', '2,0,0'])

export function Modules({ label }) {
  return (
    <svg viewBox="4 30 630 340" role="img" aria-label={label}>
      <Box x={-0.3} y={3.7} z={-0.25} w={3.6} d={3.6} h={0.25} tone="slab" />
      {oldBlock.map(([x, y, z]) => <Box key={`${x}${y}${z}`} x={x} y={y + 4} z={z} tone="old" />)}
      <Box x={4.7} y={-0.3} z={-0.25} w={3.6} d={3.6} h={0.25} tone="slab" />
      {newBlock.map(([x, y, z], i) => (
        <g key={`${x}${y}${z}`} className="lift" style={{ '--z': z }}><g className="build" style={{ animationDelay: `${0.3 + i * 0.14}s` }}><Box x={x + 5.08} y={y + 0.08} z={z} w={0.84} d={0.84} h={0.84} tone={pale.has(`${x},${y},${z}`) ? 'pale' : 'hot'} /></g></g>
      ))}
      <g className="float"><Box x={3.1} y={3.2} z={2.7} w={0.8} d={0.8} h={0.8} tone="old" /></g>
      <g className="float late"><Box x={4.1} y={2.4} z={3.3} w={0.8} d={0.8} h={0.8} tone="hot" /></g>
    </svg>
  )
}

/* ---------- Project illustrations (decorative) ---------- */

const levels = [22, 40, 30, 58, 46, 70, 36, 54, 64, 42, 26, 50, 34, 60, 44, 28]

function Wave({ x, y, w, n, h, fill }) {
  const step = w / n
  return (
    <g fill={fill}>
      {Array.from({ length: n }, (_, i) => {
        const bar = (levels[i % levels.length] / 70) * h
        return <rect key={i} className="beat" style={{ animationDelay: `s` }} x={x + i * step} y={y - bar / 2} width={step * 0.55} height={bar} rx={step * 0.2} />
      })}
    </g>
  )
}

export function HathorArt() {
  return (
    <svg viewBox="0 0 560 360" aria-hidden="true">
      <rect x="204" y="18" width="326" height="222" rx="12" fill="#3a3532" />
      <path d="M204 52h326v176a12 12 0 0 1-12 12H216a12 12 0 0 1-12-12z" fill="#fff1e4" />
      <circle cx="223" cy="35" r="5" fill="#ff7a1a" />
      <circle cx="240" cy="35" r="5" fill="#6d6661" />
      <rect x="262" y="27" width="250" height="16" rx="8" fill="#57524d" />
      <Wave x={330} y={120} w={180} n={13} h={96} fill="#ff7a1a" />
      <rect x="24" y="102" width="290" height="194" rx="12" fill="#0d0c0c" />
      <rect x="33" y="111" width="272" height="176" rx="5" fill="#ff7a1a" />
      <path d="M38 111h130L84 287H38a5 5 0 0 1-5-5V116a5 5 0 0 1 5-5z" fill="#ff9340" />
      <Wave x={54} y={199} w={234} n={16} h={110} fill="#1a1716" />
      <path d="M0 296h338v8a16 16 0 0 1-16 16H16a16 16 0 0 1-16-16z" fill="#8b827b" />
      <path d="M0 296h338v6H0z" fill="#c9beb5" />
      <rect x="394" y="130" width="112" height="212" rx="19" fill="#c9beb5" />
      <rect x="401" y="137" width="98" height="198" rx="13" fill="#1a1716" />
      <rect x="434" y="144" width="32" height="7" rx="3.5" fill="#57524d" />
      <Wave x={415} y={216} w={74} n={7} h={84} fill="#ff9340" />
      <circle cx="450" cy="298" r="15" fill="#fff1e4" />
      <path d="M446 290v16l12-8z" fill="#1a1716" />
    </svg>
  )
}

const services = [
  'M-9-9h7v7h-7zM2-9h7v7H2zM-9 2h7v7h-7zM2 2h7v7H2z',
  'M0-11 10-6V2C10 7 5 10 0 12-5 10-10 7-10 2V-6z',
  'M-11-7h8l3 3h11V9h-22z',
  'M-7-10 10 0-7 10z',
  'M-10-9h20v5h-20zM-10-2h20v5h-20zM-10 5h20v5h-20z',
  'M0-11 11 0 0 11-11 0z',
]

export function HomeLabArt() {
  return (
    <svg viewBox="0 0 560 360" aria-hidden="true">
      <rect x="20" y="20" width="520" height="320" rx="14" fill="#0d0c0c" />
      <path d="M34 20h50v320H34a14 14 0 0 1-14-14V34a14 14 0 0 1 14-14z" fill="#2b2826" />
      <rect x="38" y="42" width="28" height="28" rx="7" fill="#ff7a1a" />
      {[98, 130, 162].map((y) => <rect key={y} x="42" y={y} width="20" height="6" rx="3" fill="#6d6661" />)}
      <rect x="108" y="44" width="120" height="12" rx="6" fill="#fff1e4" />
      <rect x="436" y="40" width="80" height="20" rx="10" fill="#3a3532" />
      {services.map((icon, i) => {
        const x = 108 + (i % 3) * 140
        const y = 84 + Math.floor(i / 3) * 122
        const main = i === 1
        return (
          <g key={icon} transform={`translate(${x} ${y})`}>
            <rect width="128" height="110" rx="9" fill={main ? '#ff7a1a' : '#2b2826'} />
            <path d={icon} transform="translate(27 29)" fill={main ? '#1a1716' : '#ff9340'} />
            <circle className="pulse" style={{ animationDelay: `${i * 0.4}s` }} cx="109" cy="22" r="5" fill={main ? '#1a1716' : '#fff1e4'} />
            <rect x="16" y="54" width={[70, 58, 82, 64, 76, 54][i]} height="8" rx="4" fill={main ? '#1a1716' : '#c9beb5'} />
            {Array.from({ length: 12 }, (_, b) => (
              <rect key={b} x={16 + b * 8.2} y="78" width="5" height="16" rx="2" fill={main ? '#1a1716' : (i * 5 + b) % 17 === 4 ? '#ff7a1a' : '#6d6661'} />
            ))}
          </g>
        )
      })}
    </svg>
  )
}

/* ---------- Icons ---------- */

const strokes = {
  desktop: 'M3 4h18v12H3zM8 20h8M12 16v4',
  web: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18',
  phone: 'M7 2.5h10v19H7zM11 18.5h2',
  backend: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
  frontend: 'M3 4h18v16H3zM3 9h18M10 13l-2 2 2 2M14 13l2 2-2 2',
  data: 'M4 6c0-4 16-4 16 0s-16 4-16 0zM4 6v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
  infra: 'M7 19a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.300-1A5 5 0 0 1 17 19z',
  school: 'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  download: 'M12 3v12M7 10l5 5 5-5M4 20h16',
  close: 'M5 5l14 14M19 5 5 19',
  arrow: 'M7 17 17 7M8 7h9v9',
}

const brands = {
  github: ['0 0 16 16', 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z'],
  linkedin: ['0 0 24 24', 'M3 9h4v12H3zM5 2.800a2.200 2.200 0 1 1 0 4.400 2.200 2.200 0 0 1 0-4.400zM9.500 9h3.800v1.700c.6-1.100 2-2 3.900-2 3.800 0 4.800 2.300 4.800 5.700V21h-4v-6c0-1.600-.1-3.100-2.100-3.100s-2.400 1.500-2.400 3V21h-4z'],
}

export function Icon({ name }) {
  if (brands[name]) {
    const [box, d] = brands[name]
    return <svg className="icon" viewBox={box} fill="currentColor" aria-hidden="true"><path d={d} /></svg>
  }
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={strokes[name]} />
    </svg>
  )
}
