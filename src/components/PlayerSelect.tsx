import { motion } from 'framer-motion'
import { useState } from 'react'
import { ADULT_PLAYERS, MINOR_PLAYERS, type Player } from '../data/players'
import type { IntensityLevel } from '../types'

/** Selector local para Modo Mesa (un solo celular). */
export function PlayerSelect({
  roster,
  selectedIds,
  intensity,
  onToggle,
  onSelectAll,
  onIntensity,
  onAddExtra,
  onContinue,
  onBack,
}: {
  roster: Player[]
  selectedIds: string[]
  intensity: IntensityLevel
  onToggle: (id: string) => void
  onSelectAll: () => void
  onIntensity: (level: IntensityLevel) => void
  onAddExtra: (name: string) => void
  onContinue: () => void
  onBack: () => void
}) {
  const [extraName, setExtraName] = useState('')
  const canGo = selectedIds.length >= 2

  return (
    <div className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
      <button type="button" className="btn-ghost px-3 py-1.5 text-sm" onClick={onBack}>
        ← Atrás
      </button>

      <h2 className="font-display mt-4 text-3xl font-extrabold text-foam">¿Quién está?</h2>
      <p className="mt-2 text-sm text-muted">Modo mesa: un celular, todos en la ronda.</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {(['suave', 'picante', 'nuclear'] as IntensityLevel[]).map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => onIntensity(level)}
            className={`rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition ${
              intensity === level
                ? 'bg-coral text-ink'
                : 'border border-foam/10 bg-foam/10 text-muted'
            }`}
          >
            {level}
          </button>
        ))}
        <button type="button" className="btn-ghost ml-auto px-3 py-1.5 text-xs" onClick={onSelectAll}>
          Todos +18
        </button>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {(roster.length ? roster : ADULT_PLAYERS).map((p, i) => {
          const on = selectedIds.includes(p.id)
          return (
            <motion.button
              key={p.id}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onToggle(p.id)}
              className={`relative rounded-2xl border px-3 py-3 text-left transition ${
                on ? 'border-transparent text-ink shadow-lg' : 'border-foam/10 bg-panel/80 text-foam'
              }`}
              style={on ? { background: p.color } : undefined}
            >
              <span className="font-display text-sm font-bold leading-tight">{p.name}</span>
            </motion.button>
          )
        })}
      </div>

      <form
        className="mt-5 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          if (!extraName.trim()) return
          onAddExtra(extraName)
          setExtraName('')
        }}
      >
        <input
          value={extraName}
          onChange={(e) => setExtraName(e.target.value)}
          placeholder="¿Faltó alguien? Agrégalo"
          className="min-w-0 flex-1 rounded-full border border-foam/15 bg-ink/40 px-4 py-3 text-sm text-foam outline-none focus:border-sea/50"
        />
        <button type="submit" className="btn-ghost px-4 py-2 text-sm">
          Sumar
        </button>
      </form>

      <div className="mt-6 rounded-2xl border border-foam/10 bg-ink/30 p-4">
        <p className="text-xs font-bold tracking-wider text-muted">NO PARTICIPAN (+18)</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {MINOR_PLAYERS.map((p) => (
            <span
              key={p.id}
              className="rounded-full border border-dashed border-foam/20 px-3 py-1 text-xs text-muted line-through opacity-70"
            >
              {p.name}
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="btn-primary mt-6 w-full"
        disabled={!canGo}
        onClick={onContinue}
      >
        Entrar al after ({selectedIds.length})
      </button>
    </div>
  )
}
