
import { createContext, useContext, useState } from 'react'

const GameContext = createContext()

export function GameProvider({ children }) {
  const [xp, setXp] = useState(0)
  const [coins, setCoins] = useState(0)

  const completeSession = () => {
    setXp(prev => prev + 50)
    setCoins(prev => prev + 10)
  }

  return (
    <GameContext.Provider value={{ xp, coins, completeSession }}>
      {children}
    </GameContext.Provider>
  )
}

export const useGame = () => useContext(GameContext)
