
import { useState, useEffect } from 'react'
import { useGame } from '../context/GameContext'

export default function Pomodoro() {
  const [time, setTime] = useState(1500)
  const [running, setRunning] = useState(false)
  const { completeSession } = useGame()

  useEffect(() => {
    let interval

    if (running && time > 0) {
      interval = setInterval(() => {
        setTime(prev => prev - 1)
      }, 1000)
    }

    if (time === 0) {
      completeSession()
      setRunning(false)
      alert('Mission Complete!')
    }

    return () => clearInterval(interval)
  }, [running, time])

  return (
    <div style={{
      minHeight: '100vh',
      background: '#4FC3F7',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <h1 style={{ fontSize: '80px', color: 'white' }}>
        {Math.floor(time / 60)}:{String(time % 60).padStart(2, '0')}
      </h1>

      <button
        onClick={() => setRunning(!running)}
        style={{
          padding: '20px 40px',
          fontSize: '24px',
          borderRadius: '20px',
          background: '#ff5252',
          color: 'white'
        }}
      >
        {running ? 'Pause' : 'Start'}
      </button>
    </div>
  )
}
