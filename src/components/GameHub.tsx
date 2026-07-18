import { motion } from 'framer-motion'
import type { GameId } from '../types'

const GAMES: {
  id: GameId
  title: string
  blurb: string
  emoji: string
  tint: string
}[] = [
  {
    id: 'ruleta',
    title: 'Ruleta Picante',
    blurb: 'Por turnos: quien toca gira, todos ven el resultado.',
    emoji: '🎰',
    tint: '#FF6B4A',
  },
  {
    id: 'probable',
    title: '¿Quién es más probable?',
    blurb: 'Todos votan en su celular. El host revela.',
    emoji: '🔥',
    tint: '#F5C542',
  },
  {
    id: 'nunca',
    title: 'Yo Nunca',
    blurb: 'Si lo has hecho… bebes. El host avanza rondas.',
    emoji: '🍺',
    tint: '#2EC4B6',
  },
  {
    id: 'verdad',
    title: 'Verdad o Shot',
    blurb: 'Le toca a alguien. Responde o toma.',
    emoji: '💋',
    tint: '#FF8FAB',
  },
]

export function GameHub({
  roomCode,
  round,
  playerCount,
  isHost,
  onOpen,
  onBack,
}: {
  roomCode: string
  round: number
  playerCount: number
  isHost: boolean
  onOpen: (game: GameId) => void
  onBack: () => void
}) {
  return (
    <div className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.25em] text-sea">SALA {roomCode}</p>
          <h2 className="font-display mt-1 text-3xl font-extrabold text-foam">La carta</h2>
          <p className="mt-1 text-sm text-muted">
            {playerCount} jugadores · ronda {round}
            {isHost ? ' · HOST' : ' · esperando al host'}
          </p>
        </div>
        {isHost ? (
          <button type="button" className="btn-ghost px-3 py-1.5 text-sm" onClick={onBack}>
            Lobby
          </button>
        ) : (
          <span className="rounded-full bg-amber/20 px-3 py-1 text-xs font-bold text-amber">
            INVITADO
          </span>
        )}
      </div>

      {!isHost && (
        <p className="mt-4 rounded-2xl border border-sea/30 bg-sea/10 px-4 py-3 text-sm text-foam">
          El host elige el juego. Cuando lo abra, se te abre solo aquí.
        </p>
      )}

      <div className="mt-6 grid gap-3">
        {GAMES.map((g, i) => (
          <motion.button
            key={g.id}
            type="button"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            whileTap={isHost ? { scale: 0.985 } : undefined}
            disabled={!isHost}
            onClick={() => isHost && onOpen(g.id)}
            className={`glass flex items-center gap-4 rounded-3xl p-4 text-left ${
              isHost ? '' : 'opacity-70'
            }`}
            style={{ boxShadow: `inset 4px 0 0 ${g.tint}` }}
          >
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink/50 text-2xl">
              {g.emoji}
            </span>
            <span>
              <span className="font-display block text-xl font-bold text-foam">{g.title}</span>
              <span className="mt-0.5 block text-sm text-muted">{g.blurb}</span>
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
