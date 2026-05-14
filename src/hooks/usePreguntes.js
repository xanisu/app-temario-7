import { useState, useEffect } from 'react'

/**
 * Hook que carrega les preguntes des de /public/preguntes.json via fetch.
 * Retorna { preguntes, loading, error }
 */
export function usePreguntes() {
  const [preguntes, setPreguntes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('./preguntes.json')
      .then((res) => {
        if (!res.ok) throw new Error('No s\'ha pogut carregar preguntes.json')
        return res.json()
      })
      .then((data) => {
        setPreguntes(data.preguntes)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return { preguntes, loading, error }
}
