import { useState } from 'react'
import { Card, CardData } from './components/Card'
import './App.css'

const initialOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]

function shuffle(items: number[]) {
  return [...items].sort(() => Math.random() - 0.5)
}



export default function App() {
  const [score, setScore] = useState(0)
  const [maxScore, setMaxScore] = useState(0)
  const [round, setRound] = useState(0)
  const [order, setOrder] = useState<number[]>(initialOrder)

  function handleClick(card: CardData) {
    card.isSeen === false
      ? (() => {
          const nextScore = score + 1
          setScore(nextScore)
          if (nextScore > maxScore) {
            setMaxScore(nextScore)
          }
          setOrder((prev) => shuffle(prev))
        })()
      : (() => {
          setScore(0)
          setRound((prev) => prev + 1)
          setOrder(shuffle(initialOrder))
        })()
  }

  return (
    <>
      <h1>Score: {score}</h1>
      <h1>Max Score: {maxScore}</h1>
      <div className="cards">
      {order.map((slot) => (
        <Card key={`${round}-${slot}`} onClick={handleClick} />
      ))}
    </div>
    </>
  )
}
