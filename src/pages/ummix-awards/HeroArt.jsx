import { heroSpectrum, heroTrophy, SPECTRUM, TROPHY_SIZE } from './hero-art.js'

const trophy = heroTrophy()
const spectrum = heroSpectrum()

export default function HeroArt() {
  return (
    <div className="aw-art" aria-hidden="true">
      <svg className="aw-spectrum" viewBox={`0 0 ${SPECTRUM.width} ${SPECTRUM.height}`} preserveAspectRatio="xMaxYMax meet">
        {spectrum.map(({ x, y }) => <rect key={`${x}-${y}`} x={x} y={y} width="8" height="8" />)}
      </svg>
      <svg className="aw-trophy" viewBox={`0 0 ${TROPHY_SIZE} ${TROPHY_SIZE}`}>
        {trophy.map(({ x, y, tone }) => <rect key={`${x}-${y}`} x={x} y={y} width="12" height="12" className={`aw-${tone}`} />)}
      </svg>
    </div>
  )
}
