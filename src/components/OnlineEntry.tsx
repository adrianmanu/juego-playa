import { motion } from 'framer-motion'
import { useState } from 'react'
import { makeRoomCode } from '../lib/rng'
import type { OnlineRole } from '../types'

export function OnlineEntry({
  onBack,
  onEnter,
}: {
  onBack: () => void
  onEnter: (role: OnlineRole, code: string) => void
}) {
  const [joinCode, setJoinCode] = useState('')
  const [created] = useState(() => makeRoomCode())

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col justify-center px-5 py-10">
      <button type="button" className="btn-ghost mb-4 w-fit px-3 py-1.5 text-sm" onClick={onBack}>
        ← Atrás
      </button>

      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-xs font-semibold tracking-[0.25em] text-amber">SALA EN VIVO</p>
        <h2 className="font-display mt-2 text-3xl font-extrabold text-foam">Host o invitado</h2>
        <p className="mt-2 text-sm text-muted">
          El host elige el juego y pasa los turnos. Todos ven la misma animación y el mismo reto.
        </p>
      </motion.div>

      <div className="glass mt-6 rounded-3xl p-5">
        <p className="text-xs font-bold tracking-wider text-coral">CREAR SALA (HOST)</p>
        <p className="font-display mt-3 text-center text-4xl font-extrabold tracking-[0.35em] text-amber">
          {created}
        </p>
        <button
          type="button"
          className="btn-primary mt-5 w-full"
          onClick={() => onEnter('host', created)}
        >
          Soy el host — crear sala
        </button>
      </div>

      <div className="glass mt-4 rounded-3xl p-5">
        <p className="text-xs font-bold tracking-wider text-sea">UNIRME CON CÓDIGO</p>
        <input
          value={joinCode}
          onChange={(e) => setJoinCode(e.target.value.toUpperCase().slice(0, 6))}
          className="mt-3 w-full rounded-xl border border-foam/15 bg-ink/40 px-4 py-3 text-center font-display text-2xl font-bold tracking-[0.35em] text-sea outline-none focus:border-sea/50"
          placeholder="XXXX"
          maxLength={6}
          spellCheck={false}
        />
        <button
          type="button"
          className="btn-ghost mt-4 w-full"
          disabled={joinCode.length < 4}
          onClick={() => onEnter('guest', joinCode)}
        >
          Entrar a la sala
        </button>
      </div>

      <p className="mt-5 text-center text-xs leading-relaxed text-muted">
        Salas en la nube: pueden estar en datos o WiFi distinta. El host crea primero y comparte el
        código.
      </p>
    </div>
  )
}
