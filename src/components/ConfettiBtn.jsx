import React from 'react'
import confetti from 'canvas-confetti'

const ConfettiBtn = () => {

    const handleClick = () => {
    const duration = 5 * 1000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

    const randomInRange = (min, max) => {
      return Math.random() * (max - min) + min
    }

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        return clearInterval(interval)
      }

      const particleCount = 200 * (timeLeft / duration)

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      })

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      })
    }, 250)
  }

  return (
    <div className='flex flex-wrap items-center justify-center'>
        <button
        className='bg-pink-700 text-white px-4 py-2 rounded-full
        cursor-pointer active:scale-95'
        onClick={handleClick}>
        Trigger Fireworks
      </button>
    </div>
  )
}

export default ConfettiBtn