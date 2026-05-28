
import { useGame } from '../context/GameContext'

export default function HUD() {
  const { xp, coins } = useGame()

  return (
    <div style={{
      background: '#111',
      color: 'white',
      padding: '15px',
      display: 'flex',
      justifyContent: 'space-around'
    }}>
      <div>⭐ XP: {xp}</div>
      <div>🪙 Coins: {coins}</div>
    </div>
  )
}
