export type Player = {
  id: string
  name: string
  isMinor: boolean
  color: string
}

export const ALL_PLAYERS: Player[] = [
  { id: 'ana', name: 'ANA', isMinor: false, color: '#FF6B4A' },
  { id: 'pablo', name: 'PABLO', isMinor: false, color: '#2EC4B6' },
  { id: 'andres', name: 'ANDRES', isMinor: false, color: '#F5C542' },
  { id: 'mara', name: 'MARA', isMinor: false, color: '#FF8FAB' },
  { id: 'manu', name: 'MANU', isMinor: false, color: '#7BDFF2' },
  { id: 'sol', name: 'SOL', isMinor: false, color: '#FFD166' },
  { id: 'martin', name: 'MARTIN', isMinor: false, color: '#06D6A0' },
  { id: 'lorena-a', name: 'LORENA.A', isMinor: false, color: '#EF476F' },
  { id: 'lorena-p', name: 'LORENA.P', isMinor: false, color: '#118AB2' },
  { id: 'caroline', name: 'Caroline', isMinor: true, color: '#9AA5B1' },
  { id: 'aylin', name: 'AYLIN', isMinor: true, color: '#9AA5B1' },
  { id: 'ali', name: 'ALI', isMinor: false, color: '#B388FF' },
  { id: 'vale', name: 'VALE', isMinor: false, color: '#FF9F1C' },
  { id: 'oscar', name: 'OSCAR', isMinor: false, color: '#2EC4B6' },
  { id: 'mono', name: 'MONO', isMinor: false, color: '#FF6B4A' },
  { id: 'mishell', name: 'MISHELL', isMinor: false, color: '#F72585' },
  { id: 'damian', name: 'DAMIAN', isMinor: false, color: '#4CC9F0' },
  { id: 'carlos', name: 'CARLOS', isMinor: false, color: '#F5C542' },
  { id: 'papi-carlos', name: 'PAPI CARLOS', isMinor: false, color: '#E63946' },
  { id: 'gaby', name: 'GABY', isMinor: false, color: '#90BE6D' },
  { id: 'katy', name: 'KATY', isMinor: false, color: '#F4A261' },
]

export const ADULT_PLAYERS = ALL_PLAYERS.filter((p) => !p.isMinor)
export const MINOR_PLAYERS = ALL_PLAYERS.filter((p) => p.isMinor)

const EXTRA_COLORS = ['#FF6B4A', '#2EC4B6', '#F5C542', '#FF8FAB', '#7BDFF2', '#90BE6D', '#F4A261']

export function makeExtraPlayer(name: string, index: number): Player {
  const clean = name.trim().toUpperCase()
  const id = `extra-${clean.toLowerCase().replace(/\s+/g, '-')}-${index}`
  return {
    id,
    name: clean,
    isMinor: false,
    color: EXTRA_COLORS[index % EXTRA_COLORS.length],
  }
}
