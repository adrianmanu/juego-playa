import { onValue, ref, runTransaction, set } from 'firebase/database'
import { useCallback, useEffect, useRef, useState } from 'react'
import { getClientId } from './clientId'
import { firebaseConfigured, getFirebaseDb } from './firebase'
import { createInitialRoom, ensureMember, type RoomState } from './roomState'

type Status = 'idle' | 'connecting' | 'connected' | 'error'

type SyncApi = {
  status: Status
  peers: number
  clientId: string
  room: RoomState | null
  errorMessage: string | null
  updateRoom: (fn: (prev: RoomState) => RoomState) => void
  disconnect: () => void
}

/**
 * Sync en la nube con Firebase Realtime Database.
 * Funciona desde cualquier red (GitHub Pages, datos móviles, etc.).
 */
export function useRoomSync(roomCode: string | null, role: 'host' | 'guest' | null): SyncApi {
  const clientId = useRef(getClientId()).current
  const [status, setStatus] = useState<Status>('idle')
  const [peers, setPeers] = useState(0)
  const [room, setRoom] = useState<RoomState | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const roomRef = useRef<RoomState | null>(null)
  const unsubRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    roomRef.current = room
  }, [room])

  useEffect(() => {
    if (!roomCode || !role) {
      setStatus('idle')
      setRoom(null)
      setPeers(0)
      setErrorMessage(null)
      return
    }

    if (!firebaseConfigured()) {
      setStatus('error')
      setErrorMessage(
        'Falta configurar Firebase (.env). Sin eso las salas en la nube no funcionan. Mira el README.',
      )
      return
    }

    let cancelled = false
    setStatus('connecting')
    setErrorMessage(null)
    setRoom(null)

    const code = roomCode.toUpperCase()
    const db = getFirebaseDb()
    const roomPath = ref(db, `rooms/${code}`)

    const boot = async () => {
      try {
        const result = await runTransaction(roomPath, (current) => {
          if (cancelled) return current
          if (!current) {
            if (role !== 'host') return // abort — sala no existe
            return createInitialRoom(clientId)
          }
          return ensureMember(current as RoomState, clientId)
        })

        if (cancelled) return

        if (!result.committed || !result.snapshot.exists()) {
          setStatus('error')
          setErrorMessage(
            role === 'guest'
              ? 'La sala no existe. El host debe crearla primero con el mismo código.'
              : 'No se pudo crear la sala.',
          )
          return
        }

        const unsub = onValue(
          roomPath,
          (snap) => {
            if (!snap.exists()) {
              setStatus('error')
              setErrorMessage('La sala se cerró.')
              setRoom(null)
              return
            }
            const state = snap.val() as RoomState
            setRoom(state)
            setPeers(Math.max((state.members?.length ?? 1) - 1, 0))
            setStatus('connected')
          },
          (err) => {
            setStatus('error')
            setErrorMessage(err.message || 'Error de Firebase')
          },
        )
        unsubRef.current = unsub
      } catch (err) {
        if (cancelled) return
        setStatus('error')
        setErrorMessage(err instanceof Error ? err.message : 'Error al conectar la sala')
      }
    }

    void boot()

    return () => {
      cancelled = true
      unsubRef.current?.()
      unsubRef.current = null
    }
  }, [roomCode, role, clientId])

  const updateRoom = useCallback(
    (fn: (prev: RoomState) => RoomState) => {
      const prev = roomRef.current
      if (!prev || !roomCode || !firebaseConfigured()) return
      const next = fn(structuredClone(prev))
      roomRef.current = next
      setRoom(next)
      const db = getFirebaseDb()
      void set(ref(db, `rooms/${roomCode.toUpperCase()}`), next)
    },
    [roomCode],
  )

  const disconnect = useCallback(() => {
    unsubRef.current?.()
    unsubRef.current = null
    setRoom(null)
    setStatus('idle')
    setPeers(0)
    setErrorMessage(null)
  }, [])

  return { status, peers, clientId, room, errorMessage, updateRoom, disconnect }
}
