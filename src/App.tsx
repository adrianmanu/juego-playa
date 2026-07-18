import { useEffect, useMemo, useState } from 'react'
import { AgeGate } from './components/AgeGate'
import { GameHub } from './components/GameHub'
import { ModeSelect } from './components/ModeSelect'
import { MostLikelyGame } from './components/MostLikelyGame'
import { NeverGame } from './components/NeverGame'
import { OnlineEntry } from './components/OnlineEntry'
import { OnlineLobby } from './components/OnlineLobby'
import { PlayerSelect } from './components/PlayerSelect'
import { RouletteGame } from './components/RouletteGame'
import { Shell } from './components/Shell'
import { TruthGame } from './components/TruthGame'
import { ADULT_PLAYERS, makeExtraPlayer } from './data/players'
import {
  buildRouletteSpin,
  claimedPlayers,
  currentTurnPlayerId,
  emptyRoulette,
  type RoomState,
} from './lib/roomState'
import { useRoomSync } from './lib/useRoomSync'
import type { GameId, IntensityLevel, LocalSession, OnlineRole } from './types'

type Screen =
  | 'gate'
  | 'mode'
  | 'mesa-players'
  | 'mesa-hub'
  | 'mesa-game'
  | 'online-entry'
  | 'online'

const LOCAL_KEY = 'fiesta-playa-local-v2'

function loadLocal(): LocalSession {
  try {
    const raw = localStorage.getItem(LOCAL_KEY)
    if (raw) return JSON.parse(raw) as LocalSession
  } catch {
    /* ignore */
  }
  return {
    adultsOnlyAccepted: false,
    selectedIds: ADULT_PLAYERS.map((p) => p.id),
    intensity: 'picante',
    round: 1,
    extraPlayers: [],
    turnIndex: 0,
  }
}

export default function App() {
  const [screen, setScreen] = useState<Screen>(() =>
    loadLocal().adultsOnlyAccepted ? 'mode' : 'gate',
  )
  const [local, setLocal] = useState<LocalSession>(() => loadLocal())
  const [mesaGame, setMesaGame] = useState<GameId | null>(null)

  // Online
  const [onlineRole, setOnlineRole] = useState<OnlineRole | null>(null)
  const [roomCode, setRoomCode] = useState<string | null>(null)
  const sync = useRoomSync(screen === 'online' ? roomCode : null, onlineRole)

  // Mesa roulette local mirror
  const [mesaRoulette, setMesaRoulette] = useState(emptyRoulette())
  const [mesaVotes, setMesaVotes] = useState<Record<string, string>>({})
  const [mesaRevealed, setMesaRevealed] = useState(false)
  const [mesaDrank, setMesaDrank] = useState<Record<string, boolean>>({})
  const [mesaTruth, setMesaTruth] = useState<'truth' | 'shot' | null>(null)

  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(local))
  }, [local])

  const patchLocal = (partial: Partial<LocalSession>) =>
    setLocal((s) => ({ ...s, ...partial }))

  const mesaRoster = useMemo(
    () => [...ADULT_PLAYERS, ...local.extraPlayers],
    [local.extraPlayers],
  )
  const mesaPlayers = useMemo(
    () => mesaRoster.filter((p) => local.selectedIds.includes(p.id)),
    [mesaRoster, local.selectedIds],
  )

  const onlineRoster = useMemo(() => {
    const extras = sync.room?.extraPlayers ?? []
    return [...ADULT_PLAYERS, ...extras]
  }, [sync.room?.extraPlayers])

  const onlinePlayers = useMemo(
    () => (sync.room ? claimedPlayers(sync.room, onlineRoster) : []),
    [sync.room, onlineRoster],
  )

  const isHost = !!sync.room && sync.room.hostClientId === sync.clientId
  const myMember = sync.room?.members.find((m) => m.clientId === sync.clientId)
  const myPlayerId = myMember?.playerId ?? null

  const turnId = sync.room ? currentTurnPlayerId(sync.room) : null
  const turnPlayer = onlinePlayers.find((p) => p.id === turnId) ?? null
  const isMyTurn = !!myPlayerId && myPlayerId === turnId

  // Guests/host follow room.screen automatically while online
  const onlineScreen = sync.room?.screen ?? 'lobby'

  const openOnlineGame = (game: GameId) => {
    if (!isHost) return
    sync.updateRoom((r) => {
      const order = r.members.map((m) => m.playerId).filter(Boolean) as string[]
      return {
        ...r,
        screen: game,
        turnOrder: order,
        turnIndex: 0,
        round: 1,
        roulette: emptyRoulette(),
        probable: { votes: {}, revealed: false },
        never: { drank: {} },
        truth: { choice: null },
      }
    })
  }

  const onlineNextTurn = () => {
    sync.updateRoom((r) => {
      const nextIndex = (r.turnIndex + 1) % Math.max(r.turnOrder.length, 1)
      return {
        ...r,
        turnIndex: nextIndex,
        round: r.round + 1,
        roulette: {
          ...emptyRoulette(),
          rotation: r.roulette.rotation,
        },
        probable: { votes: {}, revealed: false },
        never: { drank: {} },
        truth: { choice: null },
      }
    })
  }

  const onlineSpin = () => {
    if (!sync.room || !isMyTurn) return
    sync.updateRoom((r) => {
      if (r.roulette.spinning || r.roulette.result) return r
      const players = claimedPlayers(r, [...ADULT_PLAYERS, ...r.extraPlayers])
      const spinToken = r.roulette.spinToken + 1
      const built = buildRouletteSpin({
        roomCode: roomCode ?? 'ROOM',
        round: r.round,
        spinToken,
        intensity: r.intensity,
        players,
        prevRotation: r.roulette.rotation,
      })
      return {
        ...r,
        roulette: {
          rotation: built.rotation,
          spinToken,
          spinning: true,
          result: built.result,
        },
      }
    })
    // Clear spinning flag after animation window for late joiners clarity
    window.setTimeout(() => {
      sync.updateRoom((r) => ({
        ...r,
        roulette: { ...r.roulette, spinning: false },
      }))
    }, 4200)
  }

  const mesaTurnPlayer =
    mesaPlayers[local.turnIndex % Math.max(mesaPlayers.length, 1)] ?? null

  const renderMesaGame = () => {
    if (!mesaGame) return null
    if (mesaGame === 'ruleta') {
      return (
        <RouletteGame
          roomCode="MESA"
          round={local.round}
          players={mesaPlayers}
          turnPlayer={mesaTurnPlayer}
          isMyTurn
          isHost
          rotation={mesaRoulette.rotation}
          spinToken={mesaRoulette.spinToken}
          spinning={mesaRoulette.spinning}
          result={mesaRoulette.result}
          onSpin={() => {
            if (mesaRoulette.result || mesaRoulette.spinning) return
            const spinToken = mesaRoulette.spinToken + 1
            const built = buildRouletteSpin({
              roomCode: 'MESA',
              round: local.round,
              spinToken,
              intensity: local.intensity,
              players: mesaPlayers,
              prevRotation: mesaRoulette.rotation,
            })
            setMesaRoulette({
              rotation: built.rotation,
              spinToken,
              spinning: true,
              result: built.result,
            })
            window.setTimeout(() => {
              setMesaRoulette((r) => ({ ...r, spinning: false }))
            }, 4200)
          }}
          onNext={() => {
            patchLocal({
              round: local.round + 1,
              turnIndex: (local.turnIndex + 1) % Math.max(mesaPlayers.length, 1),
            })
            setMesaRoulette((r) => ({
              ...emptyRoulette(),
              rotation: r.rotation,
            }))
          }}
          onBack={() => {
            setMesaGame(null)
            setScreen('mesa-hub')
          }}
        />
      )
    }
    if (mesaGame === 'probable') {
      return (
        <MostLikelyGame
          roomCode="MESA"
          round={local.round}
          players={mesaPlayers}
          meId={null}
          intensity={local.intensity}
          votes={mesaVotes}
          revealed={mesaRevealed}
          isHost
          isOnline={false}
          onVote={(id) => {
            if (mesaRevealed) return
            const key = `v${Object.keys(mesaVotes).length + 1}`
            setMesaVotes((v) => ({ ...v, [key]: id }))
          }}
          onReveal={() => setMesaRevealed(true)}
          onClearVotes={() => {
            setMesaVotes({})
            setMesaRevealed(false)
          }}
          onNext={() => {
            patchLocal({ round: local.round + 1 })
            setMesaVotes({})
            setMesaRevealed(false)
          }}
          onBack={() => {
            setMesaGame(null)
            setScreen('mesa-hub')
          }}
        />
      )
    }
    if (mesaGame === 'nunca') {
      return (
        <NeverGame
          roomCode="MESA"
          round={local.round}
          intensity={local.intensity}
          players={mesaPlayers}
          meId={null}
          drank={mesaDrank}
          isHost
          isOnline={false}
          onDrink={(yes) => {
            // In mesa, just toggle a generic flag
            setMesaDrank(yes ? { mesa: true } : {})
          }}
          onNext={() => {
            patchLocal({ round: local.round + 1 })
            setMesaDrank({})
          }}
          onBack={() => {
            setMesaGame(null)
            setScreen('mesa-hub')
          }}
        />
      )
    }
    return (
      <TruthGame
        roomCode="MESA"
        round={local.round}
        players={mesaPlayers}
        turnPlayer={mesaTurnPlayer}
        meId={mesaTurnPlayer?.id ?? null}
        intensity={local.intensity}
        choice={mesaTruth}
        isHost
        isOnline={false}
        onChoice={setMesaTruth}
        onNext={() => {
          patchLocal({
            round: local.round + 1,
            turnIndex: (local.turnIndex + 1) % Math.max(mesaPlayers.length, 1),
          })
          setMesaTruth(null)
        }}
        onBack={() => {
          setMesaGame(null)
          setScreen('mesa-hub')
        }}
      />
    )
  }

  const renderOnlinePlay = (room: RoomState) => {
    if (onlineScreen === 'lobby' || room.phase === 'lobby') {
      return (
        <OnlineLobby
          roomCode={roomCode ?? ''}
          status={sync.status}
          peers={sync.peers}
          isHost={isHost}
          clientId={sync.clientId}
          room={room}
          roster={onlineRoster}
          onClaim={(playerId, name) => {
            sync.updateRoom((r) => {
              const taken = r.members.some(
                (m) => m.playerId === playerId && m.clientId !== sync.clientId,
              )
              if (taken) return r
              return {
                ...r,
                members: r.members.map((m) =>
                  m.clientId === sync.clientId
                    ? { ...m, playerId, displayName: name }
                    : m,
                ),
              }
            })
          }}
          onIntensity={(intensity: IntensityLevel) =>
            sync.updateRoom((r) => ({ ...r, intensity }))
          }
          onAddExtra={(player) =>
            sync.updateRoom((r) => ({
              ...r,
              extraPlayers: [...r.extraPlayers, player],
            }))
          }
          onStart={() => {
            const order = room.members.map((m) => m.playerId).filter(Boolean) as string[]
            if (order.length < 2) return
            sync.updateRoom((r) => ({
              ...r,
              phase: 'playing',
              screen: 'hub',
              turnOrder: order,
              turnIndex: 0,
              round: 1,
            }))
          }}
          onLeave={() => {
            sync.disconnect()
            setOnlineRole(null)
            setRoomCode(null)
            setScreen('online-entry')
          }}
        />
      )
    }

    if (onlineScreen === 'hub') {
      return (
        <GameHub
          roomCode={roomCode ?? ''}
          round={room.round}
          playerCount={onlinePlayers.length}
          isHost={isHost}
          onOpen={openOnlineGame}
          onBack={() => {
            if (!isHost) return
            sync.updateRoom((r) => ({
              ...r,
              phase: 'lobby',
              screen: 'lobby',
            }))
          }}
        />
      )
    }

    if (onlineScreen === 'ruleta') {
      return (
        <RouletteGame
          roomCode={roomCode ?? ''}
          round={room.round}
          players={onlinePlayers}
          turnPlayer={turnPlayer}
          isMyTurn={isMyTurn}
          isHost={isHost}
          rotation={room.roulette.rotation}
          spinToken={room.roulette.spinToken}
          spinning={room.roulette.spinning}
          result={room.roulette.result}
          onSpin={onlineSpin}
          onNext={onlineNextTurn}
          onBack={() => {
            if (!isHost) return
            sync.updateRoom((r) => ({ ...r, screen: 'hub', roulette: emptyRoulette() }))
          }}
        />
      )
    }

    if (onlineScreen === 'probable') {
      return (
        <MostLikelyGame
          roomCode={roomCode ?? ''}
          round={room.round}
          players={onlinePlayers}
          meId={myPlayerId}
          intensity={room.intensity}
          votes={room.probable.votes}
          revealed={room.probable.revealed}
          isHost={isHost}
          isOnline
          onVote={(targetId) => {
            if (!myPlayerId || room.probable.revealed) return
            sync.updateRoom((r) => ({
              ...r,
              probable: {
                ...r.probable,
                votes: { ...r.probable.votes, [myPlayerId]: targetId },
              },
            }))
          }}
          onReveal={() =>
            sync.updateRoom((r) => ({
              ...r,
              probable: { ...r.probable, revealed: true },
            }))
          }
          onClearVotes={() =>
            sync.updateRoom((r) => ({
              ...r,
              probable: { votes: {}, revealed: false },
            }))
          }
          onNext={onlineNextTurn}
          onBack={() => {
            if (!isHost) return
            sync.updateRoom((r) => ({
              ...r,
              screen: 'hub',
              probable: { votes: {}, revealed: false },
            }))
          }}
        />
      )
    }

    if (onlineScreen === 'nunca') {
      return (
        <NeverGame
          roomCode={roomCode ?? ''}
          round={room.round}
          intensity={room.intensity}
          players={onlinePlayers}
          meId={myPlayerId}
          drank={room.never.drank}
          isHost={isHost}
          isOnline
          onDrink={(yes) => {
            if (!myPlayerId) return
            sync.updateRoom((r) => {
              const drank = { ...r.never.drank }
              if (yes) drank[myPlayerId] = true
              else delete drank[myPlayerId]
              return { ...r, never: { drank } }
            })
          }}
          onNext={onlineNextTurn}
          onBack={() => {
            if (!isHost) return
            sync.updateRoom((r) => ({
              ...r,
              screen: 'hub',
              never: { drank: {} },
            }))
          }}
        />
      )
    }

    return (
      <TruthGame
        roomCode={roomCode ?? ''}
        round={room.round}
        players={onlinePlayers}
        turnPlayer={turnPlayer}
        meId={myPlayerId}
        intensity={room.intensity}
        choice={room.truth.choice}
        isHost={isHost}
        isOnline
        onChoice={(choice) =>
          sync.updateRoom((r) => ({ ...r, truth: { choice } }))
        }
        onNext={onlineNextTurn}
        onBack={() => {
          if (!isHost) return
          sync.updateRoom((r) => ({
            ...r,
            screen: 'hub',
            truth: { choice: null },
          }))
        }}
      />
    )
  }

  return (
    <Shell>
      {screen === 'gate' && (
        <AgeGate
          onAccept={() => {
            patchLocal({ adultsOnlyAccepted: true })
            setScreen('mode')
          }}
        />
      )}

      {screen === 'mode' && (
        <ModeSelect
          onMesa={() => setScreen('mesa-players')}
          onOnline={() => setScreen('online-entry')}
        />
      )}

      {screen === 'mesa-players' && (
        <PlayerSelect
          roster={mesaRoster}
          selectedIds={local.selectedIds}
          intensity={local.intensity}
          onToggle={(id) => {
            const exists = local.selectedIds.includes(id)
            patchLocal({
              selectedIds: exists
                ? local.selectedIds.filter((x) => x !== id)
                : [...local.selectedIds, id],
            })
          }}
          onSelectAll={() => patchLocal({ selectedIds: mesaRoster.map((p) => p.id) })}
          onIntensity={(intensity) => patchLocal({ intensity })}
          onAddExtra={(name) => {
            const player = makeExtraPlayer(name, local.extraPlayers.length)
            if (mesaRoster.some((p) => p.name === player.name)) return
            patchLocal({
              extraPlayers: [...local.extraPlayers, player],
              selectedIds: [...local.selectedIds, player.id],
            })
          }}
          onContinue={() => {
            patchLocal({ turnIndex: 0, round: 1 })
            setScreen('mesa-hub')
          }}
          onBack={() => setScreen('mode')}
        />
      )}

      {screen === 'mesa-hub' && (
        <GameHub
          roomCode="MESA"
          round={local.round}
          playerCount={mesaPlayers.length}
          isHost
          onOpen={(game) => {
            setMesaGame(game)
            setMesaRoulette(emptyRoulette())
            setMesaVotes({})
            setMesaRevealed(false)
            setMesaDrank({})
            setMesaTruth(null)
            setScreen('mesa-game')
          }}
          onBack={() => setScreen('mesa-players')}
        />
      )}

      {screen === 'mesa-game' && renderMesaGame()}

      {screen === 'online-entry' && (
        <OnlineEntry
          onBack={() => setScreen('mode')}
          onEnter={(role, code) => {
            setOnlineRole(role)
            setRoomCode(code.toUpperCase())
            setScreen('online')
          }}
        />
      )}

      {screen === 'online' && (
        <>
          {sync.room ? (
            renderOnlinePlay(sync.room)
          ) : (
            <div className="mx-auto flex min-h-dvh max-w-lg flex-col items-center justify-center px-5 text-center">
              <p className="font-display text-2xl font-bold text-foam">
                {sync.status === 'error' ? 'No se pudo unir' : `Conectando a ${roomCode}…`}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {sync.errorMessage ??
                  (onlineRole === 'guest'
                    ? 'Esperando la sala en la nube… el host debe crearla primero.'
                    : 'Creando sala en la nube…')}
              </p>
              <p className="mt-2 text-xs text-muted">
                No hace falta la misma WiFi. Si falla, revisa que Firebase esté en el .env.
              </p>
              <button
                type="button"
                className="btn-primary mt-6"
                onClick={() => {
                  sync.disconnect()
                  setScreen('online-entry')
                }}
              >
                Volver
              </button>
            </div>
          )}
        </>
      )}
    </Shell>
  )
}
