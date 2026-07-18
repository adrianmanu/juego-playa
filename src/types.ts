import type { Intensity } from './data/content'
import type { Player } from './data/players'

export type PlayMode = 'mesa' | 'online'
export type OnlineRole = 'host' | 'guest'
export type GameId = 'ruleta' | 'probable' | 'nunca' | 'verdad'
export type IntensityLevel = Intensity

export type LocalSession = {
  adultsOnlyAccepted: boolean
  selectedIds: string[]
  intensity: IntensityLevel
  round: number
  extraPlayers: Player[]
  turnIndex: number
}

export type AppScreen =
  | 'gate'
  | 'mode'
  | 'mesa-players'
  | 'mesa-hub'
  | 'online-entry'
  | 'online-lobby'
  | 'online-play'
  | GameId
