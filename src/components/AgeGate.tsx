import { motion } from 'framer-motion'

export function AgeGate({ onAccept }: { onAccept: () => void }) {
  return (
    <div className="flex min-h-dvh items-center justify-center px-5 py-10">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        className="glass w-full max-w-md rounded-3xl p-7 shadow-2xl"
      >
        <p className="text-xs font-semibold tracking-[0.25em] text-amber">SOLO +18</p>
        <h1 className="font-display mt-3 text-4xl font-extrabold leading-none text-foam">
          Fiesta Playa
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Juego de shots, confesiones y bromas picantes para la noche. Contenido adulto,
          alcohol y vergüenza ajena garantizada.
        </p>
        <div className="mt-5 rounded-2xl border border-amber/30 bg-amber/10 px-4 py-3 text-sm text-foam/90">
          Caroline y AYLIN están en la lista pero <strong>no participan</strong> en modo +18.
          Este juego es solo para mayores de edad.
        </div>
        <button type="button" className="btn-primary mt-7 w-full text-base" onClick={onAccept}>
          Tengo +18 — entrar a la fiesta
        </button>
        <p className="mt-3 text-center text-xs text-muted">
          Si hay menores cerca, usa auriculares… o mejor cámbiense de mesa.
        </p>
      </motion.div>
    </div>
  )
}
