import confetti from 'canvas-confetti'

export function burstParty() {
  const defaults = { startVelocity: 28, spread: 0.85, ticks: 70, zIndex: 80 }
  confetti({ ...defaults, particleCount: 55, spread: 70, origin: { x: 0.2, y: 0.65 }, colors: ['#FF6B4A', '#F5C542', '#2EC4B6'] })
  confetti({ ...defaults, particleCount: 55, spread: 70, origin: { x: 0.8, y: 0.65 }, colors: ['#FF8FAB', '#F5C542', '#7BDFF2'] })
}

export function burstSoft() {
  confetti({
    particleCount: 40,
    spread: 55,
    origin: { y: 0.7 },
    colors: ['#FF6B4A', '#2EC4B6', '#F5C542'],
    zIndex: 80,
  })
}
