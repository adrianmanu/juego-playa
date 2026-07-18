import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { NEVER_HAVE_I_EVER, filterByIntensity } from '../data/content'
import type { Player } from '../data/players'
import { burstSoft } from '../lib/confetti'
import { pickIndex, roomSeed } from '../lib/rng'
import type { IntensityLevel } from '../types'
import { IntensityBadge } from './IntensityBadge'
import { GameHeader } from './Shell'

export function NeverGame({
  roomCode,
  round,
  intensity,
  players,
  meId,
  drank,
  isHost,
  isOnline,
  onDrink,
  onNext,
  onBack,
}: {
  roomCode: string
  round: number
  intensity: IntensityLevel
  players: Player[]
  meId: string | null
  drank: Record<string, boolean>
  isHost: boolean
  isOnline: boolean
  onDrink: (yes: boolean) => void
  onNext: () => void
  onBack: () => void
}) {
  const prompt = useMemo(() => {
    const pool = filterByIntensity(NEVER_HAVE_I_EVER, intensity)
    return pool[pickIndex(roomSeed(roomCode, round, 'nunca'), pool.length)]
  }, [roomCode, round, intensity])

  const drinkers = players.filter((p) => drank[p.id])
  const iDrank = meId ? !!drank[meId] : false

  return (
    <div className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
      <GameHeader
        title="Yo Nunca"
        roomCode={roomCode}
        round={round}
        onBack={onBack}
        hideBack={isOnline && !isHost}
        onNext={isHost || !isOnline ? onNext : undefined}
      />

      <motion.div
        key={prompt.id + round}
        initial={{ opacity: 0, rotate: -2, scale: 0.98 }}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        className="glass relative overflow-hidden rounded-[2rem] p-6"
      >
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-sea/20 blur-2xl" />
        <IntensityBadge intensity={prompt.intensity} />
        <p className="font-display relative mt-5 text-3xl font-extrabold leading-tight text-foam">
          {prompt.text}
        </p>
      </motion.div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            onDrink(true)
            burstSoft()
          }}
          className={`rounded-3xl px-4 py-5 font-display text-lg font-bold ${
            iDrank ? 'bg-coral text-ink' : 'bg-coral/90 text-ink'
          }`}
        >
          Yo sí… 🍻
        </motion.button>
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => onDrink(false)}
          className="rounded-3xl bg-foam/10 px-4 py-5 font-display text-lg font-bold text-foam"
        >
          Yo nunca 😇
        </motion.button>
      </div>

      {isOnline && drinkers.length > 0 && (
        <p className="mt-4 text-center text-sm text-amber">
          Confesaron: {drinkers.map((d) => d.name).join(', ')}
        </p>
      )}
    </div>
  )
}
