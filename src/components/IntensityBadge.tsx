import type { Intensity } from '../data/content'

const STYLES: Record<Intensity, string> = {
  suave: 'bg-sea/20 text-sea border-sea/40',
  picante: 'bg-coral/20 text-coral border-coral/40',
  nuclear: 'bg-rose/20 text-rose border-rose/45',
}

const LABELS: Record<Intensity, string> = {
  suave: 'SUAVE',
  picante: 'PICANTE',
  nuclear: 'NUCLEAR',
}

export function IntensityBadge({ intensity }: { intensity: Intensity }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-wider ${STYLES[intensity]}`}
    >
      {LABELS[intensity]}
    </span>
  )
}
