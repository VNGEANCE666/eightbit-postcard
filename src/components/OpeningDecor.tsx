import { useEffect, useState, type CSSProperties } from 'react'

type DecorStyle = CSSProperties & {
  '--dx'?: string
  '--delay'?: string
  '--duration'?: string
  '--desktop-left'?: string
  '--mobile-left'?: string
}

const DESKTOP_DURATION_MS = 4800
const MOBILE_DURATION_MS = 2500

const CONFETTI = [
  { left: '5%', mobileLeft: '24%', color: '#FF5D8F', size: 5, dx: '12px', delay: '0ms', duration: '3600ms' },
  { left: '12%', mobileLeft: '27%', color: '#FFD166', size: 4, dx: '-10px', delay: '220ms', duration: '3900ms' },
  { left: '19%', mobileLeft: '31%', color: '#06D6A0', size: 6, dx: '16px', delay: '120ms', duration: '3750ms' },
  { left: '27%', mobileLeft: '35%', color: '#EF476F', size: 4, dx: '-14px', delay: '380ms', duration: '4100ms' },
  { left: '34%', mobileLeft: '39%', color: '#F4F1DE', size: 5, dx: '8px', delay: '80ms', duration: '3500ms' },
  { left: '42%', mobileLeft: '43%', color: '#FF5D8F', size: 4, dx: '-12px', delay: '300ms', duration: '3850ms' },
  { left: '49%', mobileLeft: '47%', color: '#FFD166', size: 6, dx: '14px', delay: '160ms', duration: '3700ms' },
  { left: '56%', mobileLeft: '51%', color: '#06D6A0', size: 4, dx: '-8px', delay: '460ms', duration: '4200ms' },
  { left: '63%', mobileLeft: '55%', color: '#EF476F', size: 5, dx: '12px', delay: '60ms', duration: '3550ms' },
  { left: '71%', mobileLeft: '59%', color: '#F4F1DE', size: 4, dx: '-16px', delay: '280ms', duration: '4000ms' },
  { left: '78%', mobileLeft: '63%', color: '#FF5D8F', size: 6, dx: '10px', delay: '140ms', duration: '3750ms' },
  { left: '86%', mobileLeft: '67%', color: '#FFD166', size: 4, dx: '-12px', delay: '420ms', duration: '4100ms' },
  { left: '93%', mobileLeft: '71%', color: '#06D6A0', size: 5, dx: '8px', delay: '200ms', duration: '3800ms' },
]

const FLOWERS = [
  { side: 'left', color: '#FF5D8F', className: 'opening-decor__flower--left' },
  { side: 'right', color: '#06D6A0', className: 'opening-decor__flower--right' },
]

const BALLOONS = [
  { color: '#FFD166', className: 'opening-decor__balloon--left' },
  { color: '#EF476F', className: 'opening-decor__balloon--right' },
]

const decorCss = `
@keyframes opening-decor-fade{0%,80%{opacity:1}100%{opacity:0}}
@keyframes opening-decor-float{0%{transform:translateY(8px)}50%{transform:translateY(-8px)}100%{transform:translateY(2px)}}
@keyframes opening-decor-rise{0%{transform:translateY(14px)}100%{transform:translateY(-26px)}}
@keyframes opening-decor-confetti{0%{transform:translate3d(0,-12px,0) rotate(0deg);opacity:0}10%{opacity:1}85%{opacity:1}100%{transform:translate3d(var(--dx),var(--fall,105vh),0) rotate(270deg);opacity:0}}
.opening-decor__flower,.opening-decor__balloon{position:absolute;pointer-events:none;image-rendering:pixelated}
.opening-decor__flower{width:20px;height:20px;animation:opening-decor-float 4000ms steps(8,end) both}
.opening-decor__balloon{width:18px;height:26px;animation:opening-decor-rise 4400ms steps(8,end) both}
.opening-decor__flower--left{left:8px;bottom:16px}
.opening-decor__flower--right{right:8px;top:20px}
.opening-decor__balloon--left{left:16px;bottom:18%}
.opening-decor__balloon--right{right:16px;bottom:26%}
.opening-decor__confetti{position:absolute;top:0;left:var(--desktop-left);pointer-events:none;animation:opening-decor-confetti var(--duration) steps(10,end) var(--delay) both}
@media (max-width:639px){
.opening-decor__confetti:nth-of-type(even){display:none}
.opening-decor__confetti{left:var(--mobile-left);--fall:42vh;animation-duration:2000ms;animation-delay:calc(var(--delay) * .5)}
.opening-decor__flower,.opening-decor__balloon{width:16px;height:16px;animation-duration:2200ms}
.opening-decor__balloon{height:20px;animation-duration:2400ms}
.opening-decor__flower--left{left:3%;top:2%;bottom:auto}
.opening-decor__flower--right{right:3%;top:2%;bottom:auto}
.opening-decor__balloon--left{left:10%;top:5%;bottom:auto}
.opening-decor__balloon--right{display:none}
}
@media (prefers-reduced-motion:reduce){.opening-decor__flower,.opening-decor__balloon,.opening-decor__confetti{animation:none}}
`

export function OpeningDecor() {
  const [duration] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches
      ? MOBILE_DURATION_MS
      : DESKTOP_DURATION_MS,
  )
  const [visible, setVisible] = useState(
    () =>
      typeof window === 'undefined' ||
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (!visible) return
    const timer = window.setTimeout(() => setVisible(false), duration)
    return () => window.clearTimeout(timer)
  }, [visible, duration])

  if (!visible) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-x-clip overflow-y-hidden"
      style={{ animation: `opening-decor-fade ${duration}ms steps(8, end) forwards` }}
    >
      <style>{decorCss}</style>

      {CONFETTI.map((piece, index) => (
        <span
          key={index}
          className="opening-decor__confetti"
          style={
            {
              width: `${piece.size}px`,
              height: `${piece.size}px`,
              backgroundColor: piece.color,
              '--dx': piece.dx,
              '--delay': piece.delay,
              '--duration': piece.duration,
              '--desktop-left': piece.left,
              '--mobile-left': piece.mobileLeft,
            } as DecorStyle
          }
        />
      ))}

      {FLOWERS.map((flower) => (
        <svg
          key={flower.side}
          viewBox="0 0 8 8"
          shapeRendering="crispEdges"
          className={`opening-decor__flower ${flower.className}`}
        >
          <rect x="3" y="0" width="2" height="2" fill={flower.color} />
          <rect x="0" y="3" width="2" height="2" fill={flower.color} />
          <rect x="6" y="3" width="2" height="2" fill={flower.color} />
          <rect x="3" y="6" width="2" height="2" fill={flower.color} />
          <rect x="2" y="2" width="4" height="4" fill={flower.color} opacity="0.75" />
          <rect x="3" y="3" width="2" height="2" fill="#FFD166" />
        </svg>
      ))}

      {BALLOONS.map((balloon) => (
        <svg
          key={balloon.color}
          viewBox="0 0 8 12"
          shapeRendering="crispEdges"
          className={`opening-decor__balloon ${balloon.className}`}
        >
          <rect x="2" y="0" width="4" height="1" fill={balloon.color} />
          <rect x="1" y="1" width="6" height="6" fill={balloon.color} />
          <rect x="2" y="7" width="4" height="1" fill={balloon.color} />
          <rect x="3" y="8" width="2" height="1" fill="#F4F1DE" />
          <rect x="3" y="9" width="1" height="1" fill="#A8A3C7" />
          <rect x="4" y="10" width="1" height="1" fill="#A8A3C7" />
          <rect x="3" y="11" width="1" height="1" fill="#A8A3C7" />
        </svg>
      ))}
    </div>
  )
}
