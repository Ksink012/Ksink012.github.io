import { asset } from '../asset'

/**
 * Layered, frameless project artwork built from each project's own elements.
 * Every layer has a depth (--d); the parent scene's scroll position (--c, -1…1)
 * moves layers at different speeds for parallax. Some layers also read --e.
 */
const L = ({ d = 0, className = '', style, children, ...rest }) => (
  <div className={`layer ${className}`} style={{ '--d': d, ...style }} {...rest}>
    {children}
  </div>
)

/* ── T-Mobile: gateway + its screen + coupon + QR from the final poster ── */
function qrCells(seed = 7, n = 21) {
  let s = seed
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  const cells = []
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const finder = (x < 7 && y < 7) || (x > n - 8 && y < 7) || (x < 7 && y > n - 8)
      if (finder) continue
      if (rnd() > 0.52) cells.push([x, y])
    }
  return cells
}
const QR = qrCells()
const Finder = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width="7" height="7" fill="currentColor" />
    <rect x="1" y="1" width="5" height="5" fill="#fff" />
    <rect x="2" y="2" width="3" height="3" fill="currentColor" />
  </g>
)

function TMobileArt() {
  return (
    <div className="art art-tmobile">
      <L d={-40} className="tm-grid">
        <svg viewBox="0 0 400 400" aria-hidden="true">
          <g transform="translate(200 210) scale(1 .55) rotate(45)" fill="none" stroke="#fff" strokeOpacity=".35">
            {Array.from({ length: 11 }, (_, i) => (
              <g key={i}>
                <line x1={-200 + i * 40} y1="-200" x2={-200 + i * 40} y2="200" />
                <line x1="-200" y1={-200 + i * 40} x2="200" y2={-200 + i * 40} />
              </g>
            ))}
            <rect x="-120" y="-120" width="240" height="240" stroke="#fff" strokeOpacity=".9" strokeWidth="2.5" />
            <rect x="-80" y="-80" width="160" height="160" stroke="#fff" strokeOpacity=".6" strokeWidth="1.5" />
          </g>
        </svg>
      </L>
      <L d={0} className="tm-gateway">
        <img src={asset('/work/art/gateway.webp')} alt="" />
        <div className="tm-screen">
          <b>T</b>
          <span>YOU GOT</span>
          <strong>10%</strong>
          <span>OFF</span>
        </div>
      </L>
      <L d={70} className="tm-coupon">
        <b>T</b>
        <small>YOU GOT</small>
        <strong>FREE</strong>
        <span>BLANKET</span>
        <small>In store pick up only</small>
      </L>
      <L d={110} className="tm-qr">
        <small>Scan to get coupon</small>
        <svg viewBox="-1 -1 23 23" aria-hidden="true">
          <rect x="-1" y="-1" width="23" height="23" fill="#fff" />
          <Finder x={0} y={0} />
          <Finder x={14} y={0} />
          <Finder x={0} y={14} />
          {QR.map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />
          ))}
        </svg>
      </L>
      <L d={30} className="tm-label">
        From Router to Revenue
      </L>
    </div>
  )
}

/* ── Windless Chime: frame, swinging tubes, gesture waves ── */
function ChimeArt() {
  const tubes = [
    [-96, 250],
    [-58, 320],
    [-20, 210],
    [20, 290],
    [58, 240],
    [96, 330],
  ]
  return (
    <div className="art art-chime">
      <L d={-30} className="ch-orbit">
        <svg viewBox="0 0 400 400" aria-hidden="true">
          <circle cx="200" cy="200" r="170" fill="none" stroke="currentColor" strokeOpacity=".25" strokeDasharray="2 9" />
          <circle cx="200" cy="200" r="120" fill="none" stroke="currentColor" strokeOpacity=".18" />
        </svg>
      </L>
      <L d={0} className="ch-frame">
        <svg viewBox="-260 -40 520 860" aria-hidden="true">
          <defs>
            <pattern id="chdots" width="9" height="9" patternUnits="userSpaceOnUse">
              <circle cx="4.5" cy="4.5" r="2.4" fill="currentColor" />
            </pattern>
          </defs>
          <ellipse cx="0" cy="46" rx="190" ry="34" fill="currentColor" />
          <rect x="-190" y="0" width="380" height="46" fill="currentColor" />
          <ellipse cx="0" cy="0" rx="190" ry="34" fill="var(--scene-bg)" stroke="currentColor" strokeWidth="6" />
          {[-170, -60, 60, 170].map((x) => (
            <line key={x} x1={x} y1="70" x2={x} y2="690" stroke="currentColor" strokeWidth={Math.abs(x) > 100 ? 9 : 4} />
          ))}
          <g className="ch-tubes">
            {tubes.map(([x, h], i) => (
              <g key={x} className="ch-tube" style={{ '--i': i, transformOrigin: `${x}px 74px` }}>
                <line x1={x} y1="74" x2={x} y2="110" stroke="currentColor" strokeWidth="3" />
                <rect x={x - 13} y="110" width="26" height={h} rx="13" fill="url(#chdots)" stroke="currentColor" strokeWidth="5" />
              </g>
            ))}
          </g>
          <g className="ch-striker" style={{ transformOrigin: '0px 74px' }}>
            <line x1="0" y1="74" x2="0" y2="470" stroke="currentColor" strokeWidth="3" />
            <circle cx="0" cy="492" r="26" fill="var(--scene-accent)" />
          </g>
          <path d="M -230 690 h 460 v 70 a 230 36 0 0 1 -460 0 Z" fill="currentColor" />
          <ellipse cx="0" cy="690" rx="230" ry="36" fill="var(--scene-bg)" stroke="currentColor" strokeWidth="6" />
        </svg>
      </L>
      <L d={90} className="ch-hand">
        <svg viewBox="0 0 160 160" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
            <path className="wv w1" d="M40 120 q 40 -40 80 0" />
            <path className="wv w2" d="M20 96 q 60 -60 120 0" />
            <path className="wv w3" d="M2 72 q 78 -78 156 0" />
          </g>
        </svg>
        <span>rock ×1 · paper ×2</span>
      </L>
    </div>
  )
}

/* ── LUCA BUBU: mascots on a paw-print trail with map pins ── */
function LucaArt() {
  return (
    <div className="art art-luca">
      <L d={-30} className="lb-map">
        <svg viewBox="0 0 400 400" aria-hidden="true">
          <path d="M-20 300 C 80 240, 60 140, 170 130 S 300 170, 330 80 S 380 20, 420 30" fill="none" stroke="currentColor" strokeOpacity=".22" strokeWidth="34" strokeLinecap="round" />
          <path className="lb-trail" d="M-20 300 C 80 240, 60 140, 170 130 S 300 170, 330 80 S 380 20, 420 30" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="3 14" strokeLinecap="round" />
        </svg>
      </L>
      <L d={40} className="lb-pin lb-pin-a">
        <PawPin />
      </L>
      <L d={65} className="lb-pin lb-pin-b">
        <PawPin />
      </L>
      <L d={-10} className="lb-dog lb-dog-sit">
        <img src={asset('/work/art/dog-sit.webp')} alt="" />
      </L>
      <L d={50} className="lb-dog lb-dog-run">
        <img src={asset('/work/art/dog-run.webp')} alt="" />
      </L>
      <L d={120} className="lb-paws">
        {[0, 1, 2, 3].map((i) => (
          <img key={i} src={asset('/work/art/paw.webp')} alt="" style={{ '--i': i }} />
        ))}
      </L>
    </div>
  )
}

const PawPin = () => (
  <svg viewBox="0 0 40 48" aria-hidden="true">
    <ellipse cx="20" cy="18" rx="16" ry="16" fill="#FFE6A0" stroke="#E0B000" strokeWidth="2" />
    <rect x="18" y="34" width="4" height="10" rx="2" fill="#FFE6A0" stroke="#E0B000" strokeWidth="2" />
    <circle cx="20" cy="20" r="6" fill="#B97A2A" />
    <circle cx="13.5" cy="15.5" r="2" fill="#B97A2A" />
    <circle cx="26.5" cy="15.5" r="2" fill="#B97A2A" />
    <circle cx="16" cy="25" r="1.5" fill="#B97A2A" />
    <circle cx="24" cy="25" r="1.5" fill="#B97A2A" />
  </svg>
)

/* ── Hydration Tracker: bottle fills and the needle swings as you scroll ── */
function WaterArt() {
  return (
    <div className="art art-water">
      <L d={-20} className="wt-ripples">
        <svg viewBox="0 0 400 400" aria-hidden="true">
          {[60, 110, 160].map((r) => (
            <circle key={r} cx="200" cy="230" r={r} fill="none" stroke="currentColor" strokeOpacity=".2" />
          ))}
        </svg>
      </L>
      <L d={0} className="wt-bottle">
        <div className="wt-cap" />
        <div className="wt-body">
          <div className="wt-water" />
          <i className="wt-bub b1" />
          <i className="wt-bub b2" />
          <i className="wt-bub b3" />
        </div>
        <div className="wt-ticks">
          <span>500</span>
          <span>250</span>
          <span>0 ml</span>
        </div>
      </L>
      <L d={70} className="wt-gauge">
        <div className="wt-dial">
          <svg viewBox="-100 -100 200 200" aria-hidden="true">
            {Array.from({ length: 11 }, (_, i) => {
              const a = ((-225 + i * 27) * Math.PI) / 180
              return (
                <line
                  key={i}
                  x1={Math.cos(a) * 72}
                  y1={Math.sin(a) * 72}
                  x2={Math.cos(a) * (i % 5 === 0 ? 88 : 84)}
                  y2={Math.sin(a) * (i % 5 === 0 ? 88 : 84)}
                  stroke="currentColor"
                  strokeWidth={i % 5 === 0 ? 4 : 2}
                />
              )
            })}
          </svg>
          <i className="wt-needle" />
          <span>ml / day</span>
        </div>
      </L>
      <L d={110} className="wt-ble">
        <i />
        WaterTracker · BLE
      </L>
    </div>
  )
}

/* ── Catan Assistant: hex board that turns with scroll, dice, LED matrix ── */
const HEX = [[0, -2], [1, -2], [2, -2], [-0.5, -1], [0.5, -1], [1.5, -1], [2.5, -1], [-1, 0], [0, 0], [1, 0], [2, 0], [3, 0], [-0.5, 1], [0.5, 1], [1.5, 1], [2.5, 1], [0, 2], [1, 2], [2, 2]]
const HEX_FILL = ['#7fb069', '#e6c15a', '#c9733d', '#a7a29a', '#7fb069', '#e6c15a', '#3d7a4f', '#c9733d', '#e9dcb5', '#2f5f3f', '#a7a29a', '#7fb069', '#e6c15a', '#c9733d', '#2f5f3f', '#7fb069', '#a7a29a', '#e6c15a', '#2f5f3f']
const HEX_NUM = [10, 2, 9, 12, 6, 4, 10, 9, null, 11, 3, 8, 8, 3, 4, 5, 5, 6, 11]

function CatanArt() {
  const r = 26
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6
    return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`
  }).join(' ')
  return (
    <div className="art art-catan">
      <L d={0} className="ct-board">
        <svg viewBox="-140 -125 280 250" aria-hidden="true">
          {HEX.map(([q, row], i) => {
            const n = HEX_NUM[i]
            return (
              <g key={i} transform={`translate(${(q - 1) * r * 1.732} ${row * r * 1.5})`} className={n === 8 ? 'lit' : ''}>
                <polygon points={pts} fill={HEX_FILL[i]} stroke="#f6efdc" strokeWidth="2.5" />
                {n && <circle r="9" fill="#f6efdc" />}
                {n && (
                  <text y="3.5" textAnchor="middle" fontSize="10" fontWeight="700" fill={n === 6 || n === 8 ? '#c0392b' : '#2a2724'}>
                    {n}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </L>
      <L d={80} className="ct-device">
        <div className="ct-led">
          {Array.from({ length: 64 }, (_, i) => (
            <i key={i} className={[9, 10, 13, 14, 17, 22, 25, 30, 34, 35, 36, 37, 41, 46, 49, 54, 58, 59, 60, 61].includes(i) ? 'on' : ''} />
          ))}
        </div>
        <span className="ct-roll">ROLL</span>
      </L>
      <L d={130} className="ct-die ct-die-a">
        <Die pips={[[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]]} />
      </L>
      <L d={160} className="ct-die ct-die-b">
        <Die pips={[[25, 25], [50, 50], [75, 75]]} />
      </L>
    </div>
  )
}

const Die = ({ pips }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <rect x="2" y="2" width="96" height="96" rx="18" fill="#f6efdc" />
    {pips.map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="#1c1a17" />
    ))}
  </svg>
)

const ARTS = {
  't-mobile-t-ads': TMobileArt,
  'windless-chime': ChimeArt,
  'luca-bubu': LucaArt,
  'water-tracker': WaterArt,
  'catan-assistant': CatanArt,
}

export default function ProjectArt({ slug }) {
  const Art = ARTS[slug]
  return Art ? <Art /> : null
}
