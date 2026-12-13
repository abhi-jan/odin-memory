import { useEffect, useState } from 'react'
import '../styles/Card.css'

export interface CardData {
  isSeen: boolean
  image: string
  name: string
}

interface CardProps {
  onClick?: (card: CardData) => void
}

const max_id = 1025

export function Card({ onClick }: CardProps) {
  const [seen, setSeen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [pokemon, setPokemon] = useState<CardData | null>(null)
  const [error, setError] = useState<string | null>(null)

  function wasSeen() {
    setSeen(true)
  }

  function Reset() {
    setSeen(false)
  }

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    async function load() {
      try {
        const randomId = Math.floor(Math.random() * max_id) + 1
        const url = `https://pokeapi.co/api/v2/pokemon/${randomId}`
        const res = await fetch(url, { signal: controller.signal })
        if (!res.ok) throw new Error(`Request failed with status ${res.status}`)

        const data = await res.json()
        const artwork =
          data.sprites.other?.['official-artwork']?.front_default ??
          data.sprites.front_default ??
          ''

        setPokemon({
          name: data.name,
          image: artwork,
          isSeen: false,
        })
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return
        }
        setError(err instanceof Error ? err.message : 'Failed to load')
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    load()
    return () => controller.abort()
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p>{error}</p>
  if (!pokemon) return null

  return (
    <button
      type="button"
      className="card"
      onClick={() => {
        wasSeen()
        onClick?.({ ...pokemon, isSeen: seen })
      }}
      onDoubleClick={Reset}
    >
      <img src={pokemon.image} alt={pokemon.name} />
      <span className="card-name">{pokemon.name}</span>
    </button>
  )
}

