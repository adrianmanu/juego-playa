import {
  CHALLENGES,
  MOST_LIKELY,
  NEVER_HAVE_I_EVER,
  ROULETTE_SLICES,
  TRUTH_OR_SHOT,
  fillPlayers,
  filterByIntensity,
  type Intensity,
} from '../data/content'
import type { Player } from '../data/players'
import type { GameId, IntensityLevel } from '../types'
import { pickIndex, roomSeed } from './rng'

export type Member = {
  clientId: string
  playerId: string | null
  displayName: string | null
  joinedAt: number
}

export type RouletteResultShared = {
  sliceIndex: number
  sliceLabel: string
  sliceColor: string
  challengeId: string
  intensity: Intensity
  text: string
}

export type RoomState = {
  hostClientId: string
  phase: 'lobby' | 'playing'
  screen: 'lobby' | 'hub' | GameId
  intensity: IntensityLevel
  extraPlayers: Player[]
  members: Member[]
  turnOrder: string[]
  turnIndex: number
  round: number
  roulette: {
    rotation: number
    spinToken: number
    spinning: boolean
    result: RouletteResultShared | null
  }
  probable: {
    votes: Record<string, string>
    revealed: boolean
  }
  never: {
    drank: Record<string, boolean>
  }
  truth: {
    choice: 'truth' | 'shot' | null
  }
}

export function createInitialRoom(hostClientId: string): RoomState {
  return {
    hostClientId,
    phase: 'lobby',
    screen: 'lobby',
    intensity: 'picante',
    extraPlayers: [],
    members: [
      {
        clientId: hostClientId,
        playerId: null,
        displayName: null,
        joinedAt: Date.now(),
      },
    ],
    turnOrder: [],
    turnIndex: 0,
    round: 1,
    roulette: emptyRoulette(),
    probable: { votes: {}, revealed: false },
    never: { drank: {} },
    truth: { choice: null },
  }
}

export function emptyRoulette(): RoomState['roulette'] {
  return {
    rotation: 0,
    spinToken: 0,
    spinning: false,
    result: null,
  }
}

export function claimedPlayers(room: RoomState, roster: Player[]): Player[] {
  const ids = room.members.map((m) => m.playerId).filter(Boolean) as string[]
  return ids
    .map((id) => roster.find((p) => p.id === id))
    .filter(Boolean) as Player[]
}

export function currentTurnPlayerId(room: RoomState): string | null {
  if (!room.turnOrder.length) return null
  return room.turnOrder[room.turnIndex % room.turnOrder.length] ?? null
}

export function ensureMember(room: RoomState, clientId: string): RoomState {
  if (room.members.some((m) => m.clientId === clientId)) return room
  return {
    ...room,
    members: [
      ...room.members,
      { clientId, playerId: null, displayName: null, joinedAt: Date.now() },
    ],
  }
}

export function buildRouletteSpin(args: {
  roomCode: string
  round: number
  spinToken: number
  intensity: IntensityLevel
  players: Player[]
  prevRotation: number
}): { rotation: number; result: RouletteResultShared } {
  const { roomCode, round, spinToken, intensity, players, prevRotation } = args
  const pool = filterByIntensity(CHALLENGES, intensity)
  const sliceSeed = roomSeed(roomCode, round, `slice-${spinToken}`)
  const challSeed = roomSeed(roomCode, round, `challenge-${spinToken}`)
  const fillSeed = roomSeed(roomCode, round, `fill-${spinToken}`)

  const sliceIndex = pickIndex(sliceSeed, ROULETTE_SLICES.length)
  const slice = ROULETTE_SLICES[sliceIndex]
  const categoryPool = pool.filter((c) => c.category === slice.key)
  const list = categoryPool.length ? categoryPool : pool
  const challenge = list[pickIndex(challSeed, list.length)]
  const filled = fillPlayers(challenge.text, players, fillSeed)

  const sliceAngle = 360 / ROULETTE_SLICES.length
  const targetAngle = 360 - (sliceIndex * sliceAngle + sliceAngle / 2)
  const extra = 360 * 5
  const rotation = prevRotation + extra + targetAngle - (prevRotation % 360)

  return {
    rotation,
    result: {
      sliceIndex,
      sliceLabel: slice.label,
      sliceColor: slice.color,
      challengeId: challenge.id,
      intensity: challenge.intensity,
      text: filled.text,
    },
  }
}

export function promptFor(
  game: GameId,
  roomCode: string,
  round: number,
  intensity: IntensityLevel,
) {
  if (game === 'probable') {
    const pool = filterByIntensity(MOST_LIKELY, intensity)
    return pool[pickIndex(roomSeed(roomCode, round, 'probable'), pool.length)]
  }
  if (game === 'nunca') {
    const pool = filterByIntensity(NEVER_HAVE_I_EVER, intensity)
    return pool[pickIndex(roomSeed(roomCode, round, 'nunca'), pool.length)]
  }
  if (game === 'verdad') {
    const pool = filterByIntensity(TRUTH_OR_SHOT, intensity)
    return pool[pickIndex(roomSeed(roomCode, round, 'verdad'), pool.length)]
  }
  return null
}
