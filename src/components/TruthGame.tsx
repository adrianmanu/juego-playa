import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { TRUTH_OR_SHOT, filterByIntensity } from '../data/content'
import type { Player } from '../data/players'
import { burstParty } from '../lib/confetti'
import { pickIndex, roomSeed } from '../lib/rng'
import type { IntensityLevel } from '../types'
import { IntensityBadge } from './IntensityBadge'
import { GameHeader } from './Shell'

export function TruthGame({
  roomCode,
  round,
  players,
  turnPlayer,
  meId,
  intensity,
  choice,
  isHost,
  isOnline,
  onChoice,
  onNext,
  onBack,
}: {
  roomCode: string
  round: number
  players: Player[]
  turnPlayer: Player | null
  meId: string | null
  intensity: IntensityLevel
  choice: 'truth' | 'shot' | null
  isHost: boolean
  isOnline: boolean
  onChoice: (choice: 'truth' | 'shot') => void
  onNext: () => void
  onBack: () => void
}) {
  const prompt = useMemo(() => {
    const pool = filterByIntensity(TRUTH_OR_SHOT, intensity)
    return pool[pickIndex(roomSeed(roomCode, round, 'verdad'), pool.length)]
  }, [roomCode, round, intensity])

  const target =
    turnPlayer ??
    players[pickIndex(roomSeed(roomCode, round, 'verdad-target'), Math.max(players.length, 1))]

  const isMe = !!meId && !!target && meId === target.id
  const canChoose = (!isOnline && true) || isMe || isHost

  return (
    <div className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
      <GameHeader
        title="Verdad o Shot"
        roomCode={roomCode}
        round={round}
        onBack={onBack}
        hideBack={isOnline && !isHost}
        onNext={isHost || !isOnline ? onNext : undefined}
      />

      {target && (
        <motion.div
          key={target.id + round}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-3xl border p-5 ${isMe ? 'border-amber bg-amber/15' : 'border-foam/10 bg-panel/80'}`}
        >
          <p className="text-xs font-bold tracking-[0.2em] text-muted">LE TOCA A</p>
          <p className="font-display mt-1 text-3xl font-extrabold" style={{ color: target.color }}>
            {target.name}
          </p>
          {isMe && <p className="mt-2 text-sm font-semibold text-amber">Eres tú. Elige.</p>}
          {!isMe && isOnline && (
            <p className="mt-2 text-sm text-muted">Todos ven la pregunta; responde quien toca.</p>
          )}
        </motion.div>
      )}

      <motion.div
        key={prompt.id + round}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.08 }}
        className="glass mt-4 rounded-3xl p-5"
      >
        <IntensityBadge intensity={prompt.intensity} />
        <p className="font-display mt-3 text-2xl font-bold leading-snug text-foam">{prompt.text}</p>
      </motion.div>

      {canChoose && !choice && (
        <div className="mt-6 grid grid-cols-2 gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              onChoice('truth')
              burstParty()
            }}
            className="rounded-3xl bg-sea/85 px-4 py-6 font-display text-xl font-extrabold text-ink"
          >
            VERDAD
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              onChoice('shot')
              burstParty()
            }}
            className="rounded-3xl bg-coral/90 px-4 py-6 font-display text-xl font-extrabold text-ink"
          >
            SHOT
          </motion.button>
        </div>
      )}

      {choice === 'truth' && (
        <p className="mt-4 text-center text-sm text-sea">Eligió VERDAD. Suéltalo sin filtro.</p>
      )}
      {choice === 'shot' && (
        <p className="mt-4 text-center text-sm text-coral">Eligió SHOT. Salud y a seguir.</p>
      )}
      {!canChoose && !choice && (
        <p className="mt-6 text-center text-sm text-muted">Esperando la decisión…</p>
      )}
    </div>
  )
}
