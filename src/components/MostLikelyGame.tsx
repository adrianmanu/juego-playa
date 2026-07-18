import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo } from 'react'
import { filterByIntensity, MOST_LIKELY } from '../data/content'
import type { Player } from '../data/players'
import { burstSoft } from '../lib/confetti'
import { pickIndex, roomSeed } from '../lib/rng'
import type { IntensityLevel } from '../types'
import { IntensityBadge } from './IntensityBadge'
import { GameHeader } from './Shell'

export function MostLikelyGame({
  roomCode,
  round,
  players,
  meId,
  intensity,
  votes,
  revealed,
  isHost,
  isOnline,
  onVote,
  onReveal,
  onClearVotes,
  onNext,
  onBack,
}: {
  roomCode: string
  round: number
  players: Player[]
  meId: string | null
  intensity: IntensityLevel
  votes: Record<string, string>
  revealed: boolean
  isHost: boolean
  isOnline: boolean
  onVote: (targetId: string) => void
  onReveal: () => void
  onClearVotes: () => void
  onNext: () => void
  onBack: () => void
}) {
  const prompt = useMemo(() => {
    const pool = filterByIntensity(MOST_LIKELY, intensity)
    return pool[pickIndex(roomSeed(roomCode, round, 'probable'), pool.length)]
  }, [roomCode, round, intensity])

  useEffect(() => {
    if (revealed) burstSoft()
  }, [revealed])

  const totals = useMemo(() => {
    const map: Record<string, number> = {}
    for (const p of players) map[p.id] = 0
    Object.values(votes).forEach((id) => {
      map[id] = (map[id] ?? 0) + 1
    })
    return map
  }, [votes, players])

  const winnerIds = useMemo(() => {
    const max = Math.max(0, ...Object.values(totals))
    if (max === 0) return [] as string[]
    return Object.entries(totals)
      .filter(([, v]) => v === max)
      .map(([id]) => id)
  }, [totals])

  const myVote = meId ? votes[meId] : null

  return (
    <div className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
      <GameHeader
        title="Más probable"
        roomCode={roomCode}
        round={round}
        onBack={onBack}
        hideBack={isOnline && !isHost}
        onNext={isHost || !isOnline ? onNext : undefined}
      />

      <motion.div
        key={prompt.id + round}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-5"
      >
        <IntensityBadge intensity={prompt.intensity} />
        <p className="font-display mt-3 text-2xl font-bold leading-snug text-foam">{prompt.text}</p>
        <p className="mt-3 text-sm text-muted">
          {isOnline
            ? 'Cada uno vota en su celular. El host revela y pasa de ronda.'
            : 'Toquen nombres para votar. Luego revelen.'}
        </p>
      </motion.div>

      <div className="mt-5 grid grid-cols-2 gap-2">
        {players.map((p) => {
          const selected = myVote === p.id
          const count = totals[p.id] ?? 0
          const isWinner = revealed && winnerIds.includes(p.id)
          return (
            <motion.button
              key={p.id}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => !revealed && onVote(p.id)}
              className={`rounded-2xl border px-3 py-3 text-left transition ${
                isWinner
                  ? 'border-amber bg-amber text-ink'
                  : selected
                    ? 'border-coral bg-coral/20 text-foam'
                    : 'border-foam/10 bg-panel/70 text-foam'
              }`}
            >
              <span className="font-display text-sm font-bold">{p.name}</span>
              {(revealed || !isOnline) && (
                <span className="mt-1 block text-xs opacity-80">
                  {revealed ? `${count} voto${count === 1 ? '' : 's'}` : `${count}`}
                </span>
              )}
            </motion.button>
          )
        })}
      </div>

      {(isHost || !isOnline) && (
        <div className="mt-5 flex gap-2">
          <button type="button" className="btn-ghost flex-1" onClick={onClearVotes}>
            Limpiar
          </button>
          <button
            type="button"
            className="btn-primary flex-1"
            disabled={Object.keys(votes).length === 0 || revealed}
            onClick={onReveal}
          >
            Revelar
          </button>
        </div>
      )}

      {isOnline && !isHost && (
        <p className="mt-5 text-center text-sm text-muted">
          {revealed ? 'El host pasará a la siguiente…' : 'Vota y espera la revelación del host.'}
        </p>
      )}

      <AnimatePresence>
        {revealed && winnerIds.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-5 rounded-3xl border border-amber/40 bg-amber/15 p-5 text-center"
          >
            <p className="text-xs font-bold tracking-[0.2em] text-amber">TOMAN</p>
            <p className="font-display mt-2 text-2xl font-extrabold text-foam">
              {winnerIds.map((id) => players.find((p) => p.id === id)?.name).join(' & ')}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
