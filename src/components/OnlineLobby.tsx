import { motion } from 'framer-motion'
import { useState } from 'react'
import { MINOR_PLAYERS, makeExtraPlayer, type Player } from '../data/players'
import type { IntensityLevel } from '../types'
import type { RoomState } from '../lib/roomState'

export function OnlineLobby({
  roomCode,
  status,
  peers,
  isHost,
  clientId,
  room,
  roster,
  onClaim,
  onIntensity,
  onAddExtra,
  onStart,
  onLeave,
}: {
  roomCode: string
  status: string
  peers: number
  isHost: boolean
  clientId: string
  room: RoomState
  roster: Player[]
  onClaim: (playerId: string, name: string) => void
  onIntensity: (level: IntensityLevel) => void
  onAddExtra: (player: Player) => void
  onStart: () => void
  onLeave: () => void
}) {
  const me = room.members.find((m) => m.clientId === clientId)
  const claimedIds = new Set(room.members.map((m) => m.playerId).filter(Boolean))
  const readyCount = room.members.filter((m) => m.playerId).length
  const [extraName, setExtraName] = useState('')

  return (
    <div className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.25em] text-sea">SALA {roomCode}</p>
          <h2 className="font-display mt-1 text-3xl font-extrabold text-foam">Lobby</h2>
          <p className="mt-1 text-sm text-muted">
            {status === 'connected' ? `${peers} enlace(s) P2P` : 'Conectando…'} ·{' '}
            {isHost ? 'Eres el HOST' : 'Eres invitado'}
          </p>
        </div>
        <button type="button" className="btn-ghost px-3 py-1.5 text-sm" onClick={onLeave}>
          Salir
        </button>
      </div>

      <div className="glass mt-5 rounded-3xl p-4">
        <p className="text-xs font-bold tracking-wider text-muted">EN LA SALA</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {room.members.map((m) => (
            <span
              key={m.clientId}
              className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                m.clientId === room.hostClientId
                  ? 'bg-amber text-ink'
                  : m.playerId
                    ? 'bg-sea/25 text-sea'
                    : 'bg-foam/10 text-muted'
              }`}
            >
              {m.displayName ?? 'Eligiendo…'}
              {m.clientId === room.hostClientId ? ' · HOST' : ''}
              {m.clientId === clientId ? ' · TÚ' : ''}
            </span>
          ))}
        </div>
      </div>

      <h3 className="font-display mt-6 text-xl font-bold text-foam">¿Quién eres?</h3>
      <p className="mt-1 text-sm text-muted">Toca tu nombre. Nadie más puede tomarlo.</p>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {roster.map((p, i) => {
          const taken = claimedIds.has(p.id) && me?.playerId !== p.id
          const mine = me?.playerId === p.id
          return (
            <motion.button
              key={p.id}
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.015 }}
              disabled={taken}
              whileTap={taken ? undefined : { scale: 0.96 }}
              onClick={() => onClaim(p.id, p.name)}
              className={`rounded-2xl border px-3 py-3 text-left text-sm font-bold ${
                mine
                  ? 'border-transparent text-ink'
                  : taken
                    ? 'border-foam/5 bg-ink/40 text-muted opacity-40'
                    : 'border-foam/10 bg-panel/80 text-foam'
              }`}
              style={mine ? { background: p.color } : undefined}
            >
              {p.name}
            </motion.button>
          )
        })}
      </div>

      {isHost && (
        <>
          <form
            className="mt-4 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              if (!extraName.trim()) return
              const player = makeExtraPlayer(extraName, roster.length)
              if (roster.some((p) => p.name === player.name)) return
              onAddExtra(player)
              setExtraName('')
            }}
          >
            <input
              value={extraName}
              onChange={(e) => setExtraName(e.target.value)}
              placeholder="Sumar nombre extra"
              className="min-w-0 flex-1 rounded-full border border-foam/15 bg-ink/40 px-4 py-3 text-sm text-foam outline-none"
            />
            <button type="submit" className="btn-ghost px-4 text-sm">
              Sumar
            </button>
          </form>

          <div className="mt-5 flex flex-wrap gap-2">
            {(['suave', 'picante', 'nuclear'] as IntensityLevel[]).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => onIntensity(level)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wider ${
                  room.intensity === level ? 'bg-coral text-ink' : 'bg-foam/10 text-muted'
                }`}
              >
                {level}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn-primary mt-6 w-full"
            disabled={readyCount < 2}
            onClick={onStart}
          >
            Empezar fiesta ({readyCount} listos)
          </button>
        </>
      )}

      {!isHost && (
        <p className="mt-6 rounded-2xl border border-amber/30 bg-amber/10 px-4 py-3 text-center text-sm text-foam">
          {me?.playerId
            ? 'Listo. Espera a que el host inicie la fiesta…'
            : 'Elige tu nombre y espera al host.'}
        </p>
      )}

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

      </div>
  )
}
