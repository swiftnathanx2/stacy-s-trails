import { IMG } from '../../assets'

// Shows a product picture as a CSS background so we can zoom (z) and re-center (x, y) the crop.
// p needs: img (key in IMG), z (zoom %), x and y (focus point %), name (for screen readers).
export default function Pimg({ p, zoomAdd = 0, className = '' }) {
  const z = p.z + zoomAdd
  return (
    <div
      className={'pimg w-full h-full ' + className}
      style={{
        backgroundImage: `url(${IMG[p.img]})`,
        backgroundSize: z <= 100 ? 'cover' : z + '%',
        backgroundPosition: p.x + '% ' + p.y + '%',
      }}
      role="img"
      aria-label={p.name}
    />
  )
}
