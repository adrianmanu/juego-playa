import { motion } from 'framer-motion'

export function ModeSelect({
  onMesa,
  onOnline,
}: {
  onMesa: () => void
  onOnline: () => void
}) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col justify-center px-5 py-10">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-xs font-semibold tracking-[0.25em] text-sea">CÓMO JUEGAN</p>
        <h2 className="font-display mt-2 text-3xl font-extrabold text-foam">Elige el modo</h2>
        <p className="mt-2 text-sm text-muted">
          En varios celulares hace falta un host que controle la sala.
        </p>
      </motion.div>

      <div className="mt-6 grid gap-3">
        <ModeCard
          title="Modo Mesa"
          subtitle="Un solo celular en el centro. Todos miran y se pasan el phone."
          accent="coral"
          onClick={onMesa}
        />
        <ModeCard
          title="Varios celulares"
          subtitle="Un host crea la sala. Los demás entran con el código y todos ven lo mismo en vivo."
          accent="sea"
          onClick={onOnline}
        />
      </div>
    </div>
  )
}

function ModeCard({
  title,
  subtitle,
  accent,
  onClick,
}: {
  title: string
  subtitle: string
  accent: 'coral' | 'sea'
  onClick: () => void
}) {
  const ring = accent === 'coral' ? 'hover:border-coral/50' : 'hover:border-sea/50'
  const tag = accent === 'coral' ? 'text-coral' : 'text-sea'

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`glass rounded-3xl p-5 text-left transition-colors ${ring}`}
    >
      <p className={`text-xs font-bold tracking-[0.2em] ${tag}`}>JUGAR</p>
      <h3 className="font-display mt-1 text-2xl font-bold text-foam">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{subtitle}</p>
    </motion.button>
  )
}
