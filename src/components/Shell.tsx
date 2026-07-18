import type { ReactNode } from 'react'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="bg-night relative min-h-dvh">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-48 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.08) 0 1px, transparent 1px), radial-gradient(circle at 80% 40%, rgba(255,255,255,0.06) 0 1px, transparent 1px)',
          backgroundSize: '48px 48px, 36px 36px',
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}

export function GameHeader({
  title,
  roomCode,
  round,
  onBack,
  onNext,
  hideBack = false,
}: {
  title: string
  roomCode: string
  round: number
  onBack: () => void
  onNext?: () => void
  hideBack?: boolean
}) {
  return (
    <div className="mb-5 flex items-center justify-between gap-2">
      {hideBack ? (
        <span className="w-16" />
      ) : (
        <button type="button" className="btn-ghost px-3 py-1.5 text-sm" onClick={onBack}>
          ← Menú
        </button>
      )}
      <div className="text-center">
        <p className="font-display text-sm font-bold text-foam">{title}</p>
        <p className="text-[11px] tracking-wider text-muted">
          {roomCode} · R{round}
        </p>
      </div>
      {onNext ? (
        <button type="button" className="btn-ghost px-3 py-1.5 text-sm" onClick={onNext}>
          Siguiente
        </button>
      ) : (
        <span className="w-16" />
      )}
    </div>
  )
}
