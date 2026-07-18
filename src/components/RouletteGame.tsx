import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { ROULETTE_SLICES } from '../data/content'
import type { Player } from '../data/players'
import { burstParty } from '../lib/confetti'
import type { RouletteResultShared } from '../lib/roomState'
import { IntensityBadge } from './IntensityBadge'
import { GameHeader } from './Shell'

export function RouletteGame({
  roomCode,
  round,
  players,
  turnPlayer,
  isMyTurn,
  isHost,
  rotation,
  spinToken,
  spinning,
  result,
  onSpin,
  onNext,
  onBack,
}: {
  roomCode: string
  round: number
  players: Player[]
  turnPlayer: Player | null
  isMyTurn: boolean
  isHost: boolean
  rotation: number
  spinToken: number
  spinning: boolean
  result: RouletteResultShared | null
  onSpin: () => void
  onNext: () => void
  onBack: () => void
}) {
  const [localRotation, setLocalRotation] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [animating, setAnimating] = useState(false)
  const lastToken = useRef(0)

  useEffect(() => {
    if (spinToken <= 0) return
    if (spinToken === lastToken.current && !spinning && result) {
      setLocalRotation(rotation)
      setShowResult(true)
      setAnimating(false)
      return
    }
    if (spinToken !== lastToken.current) {
      lastToken.current = spinToken
      setShowResult(false)
      setAnimating(true)
      setLocalRotation(rotation)
      window.setTimeout(() => {
        setAnimating(false)
        setShowResult(true)
        burstParty()
      }, 4100)
    }
  }, [spinToken, rotation, spinning, result])

  useEffect(() => {
    if (spinToken === 0 && !result) {
      lastToken.current = 0
      setShowResult(false)
      setAnimating(false)
    }
  }, [spinToken, result, round])

  const canSpin = isMyTurn && !animating && !result && !spinning
  const canNext = (isMyTurn || isHost) && !!result && !animating
  const highlightsMe =
    isMyTurn &&
    result &&
    turnPlayer &&
    result.text.toUpperCase().includes(turnPlayer.name.toUpperCase())

  return (
    <div className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
      <GameHeader
        title="Ruleta Picante"
        roomCode={roomCode}
        round={round}
        onBack={isHost ? onBack : () => undefined}
        hideBack={!isHost}
        onNext={canNext ? onNext : undefined}
      />

      <div
        className={`mb-4 rounded-2xl border px-4 py-3 ${
          isMyTurn ? 'border-amber bg-amber/15' : 'border-foam/10 bg-panel/70'
        }`}
      >
        <p className="text-xs font-bold tracking-[0.2em] text-muted">TURNO DE</p>
        <p className="font-display text-2xl font-extrabold text-foam">
          {turnPlayer?.name ?? '—'}
          {isMyTurn ? ' · TE TOCA' : ''}
        </p>
        {!isMyTurn && !result && (
          <p className="mt-1 text-sm text-muted">Espera… verás la ruleta girar en vivo.</p>
        )}
      </div>

      <div className="relative mx-auto mt-2 w-full max-w-sm">
        <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1">
          <div className="h-0 w-0 border-l-[12px] border-r-[12px] border-t-[22px] border-l-transparent border-r-transparent border-t-amber drop-shadow-lg" />
        </div>

        <motion.div
          className="relative aspect-square w-full rounded-full border-4 border-foam/20 shadow-2xl"
          animate={{ rotate: localRotation }}
          transition={{ duration: animating ? 4.1 : 0, ease: [0.15, 0.8, 0.1, 1] }}
          style={{
            background: conicGradient(),
            boxShadow: '0 0 60px rgba(255,107,74,0.25), inset 0 0 40px rgba(0,0,0,0.35)',
          }}
        >
          {ROULETTE_SLICES.map((slice, i) => {
            const angle = (360 / ROULETTE_SLICES.length) * i + 360 / ROULETTE_SLICES.length / 2
            return (
              <span
                key={`${slice.label}-${i}`}
                className="absolute left-1/2 top-1/2 origin-center text-[10px] font-extrabold tracking-wide text-ink/90 sm:text-xs"
                style={{
                  transform: `rotate(${angle}deg) translateY(-42%)`,
                }}
              >
                {slice.label}
              </span>
            )
          })}
          <div className="absolute inset-[32%] grid place-items-center rounded-full bg-ink shadow-inner">
            <span className="font-display text-lg font-extrabold text-amber">+18</span>
          </div>
        </motion.div>
      </div>

      {canSpin ? (
        <button
          type="button"
          className="btn-primary mx-auto mt-8 flex w-full max-w-sm justify-center text-lg"
          onClick={onSpin}
        >
          GIRAR LA RULETA
        </button>
      ) : (
        <p className="mt-8 text-center text-sm font-semibold text-muted">
          {animating || spinning
            ? 'Girando…'
            : result
              ? canNext
                ? 'Listo — toca Siguiente para pasar el turno'
                : 'Esperando a que pasen el turno…'
              : `Esperando a ${turnPlayer?.name ?? 'alguien'}…`}
        </p>
      )}

      <AnimatePresence mode="wait">
        {showResult && result && (
          <motion.div
            key={`${result.challengeId}-${spinToken}`}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className={`glass mt-6 rounded-3xl p-5 ${highlightsMe ? 'ring-2 ring-amber' : ''}`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-3 py-1 text-xs font-extrabold text-ink"
                style={{ background: result.sliceColor }}
              >
                {result.sliceLabel}
              </span>
              <IntensityBadge intensity={result.intensity} />
            </div>
            <p className="font-display mt-4 text-2xl font-bold leading-snug text-foam">
              {result.text}
            </p>
            <p className="mt-3 text-sm text-muted">
              Cumple {turnPlayer?.name ?? 'el turno'}… o shot de castigo.
            </p>
            {players.length > 0 && null}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function conicGradient() {
  const n = ROULETTE_SLICES.length
  const parts = ROULETTE_SLICES.map((s, i) => {
    const start = (i / n) * 360
    const end = ((i + 1) / n) * 360
    return `${s.color} ${start}deg ${end}deg`
  })
  return `conic-gradient(${parts.join(', ')})`
}
