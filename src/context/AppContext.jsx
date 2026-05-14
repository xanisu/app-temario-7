import { createContext, useContext, useState, useCallback } from 'react'
import { shuffle } from '../utils/shuffle'

const AppContext = createContext(null)

const NOM_BROMA = 'Caflona'

const MISSATGES_NOTA = {
  alta: [
    '¡Caflona, ets una crack absoluta! 🌟 L\'examen el petes segur.',
    'Impressionant, Caflona! Ets la reina de la República. 👑',
    '¡Nota de 10! Caflona, crec que tu saps més de la guerra que Franco. 🎉',
  ],
  mitjana: [
    'Molt bé, Caflona! Amb una mica més de repàs ho tens controlat. 💪',
    'Vas per bon camí, Caflona! Unes quantes rondes més i ets imparable. 📚',
    'No està malament, Caflona. Revisa les fallades i tornes a intentar. 🔍',
  ],
  baixa: [
    'Tranquil·la, Caflona, encara hi ha temps! Tu pots! 📚✨',
    'No et rendeixis, Caflona! La batalla de l\'Ebre tampoc es va guanyar al primer intent. ⚔️',
    'Ànims, Caflona! Repassa i torna a la càrrega. L\'examen no és demà... o sí? 😅',
  ],
}

export function AppProvider({ children, totesPreguntesOriginals }) {
  // ── Pantalla activa ──────────────────────────────────────────────────────────
  const [pantalla, setPantalla] = useState('attract') // attract | joke | session | test | results

  // ── Sessió ──────────────────────────────────────────────────────────────────
  const [sessioPreguntes, setSessioPreguntes] = useState([])
  const [indexActual, setIndexActual] = useState(0)

  // ── Puntuació i historial ────────────────────────────────────────────────────
  const [puntuacio, setPuntuacio] = useState(0)
  const [preguntesComptades, setPreguntesComptades] = useState(0)
  const [historialFallades, setHistorialFallades] = useState([])

  // ── Millor puntuació (localStorage) ─────────────────────────────────────────
  const [millorPuntuacio, setMillorPuntuacio] = useState(() => {
    const saved = localStorage.getItem('millorPuntuacio')
    return saved ? parseInt(saved, 10) : 0
  })

  // ── Missatge d'ànim ──────────────────────────────────────────────────────────
  const [missatgeAnim, setMissatgeAnim] = useState('')

  // ────────────────────────────────────────────────────────────────────────────
  // Iniciar sessió: barreja preguntes i en tria el nombre seleccionat
  // ────────────────────────────────────────────────────────────────────────────
  const iniciarSessio = useCallback(
    (quantitat) => {
      const barrejades = shuffle(totesPreguntesOriginals)
      const seleccionades =
        quantitat === 'totes' ? barrejades : barrejades.slice(0, quantitat)
      setSessioPreguntes(seleccionades)
      setIndexActual(0)
      setPuntuacio(0)
      setPreguntesComptades(0)
      setHistorialFallades([])
      setPantalla('test')
    },
    [totesPreguntesOriginals],
  )

  // ────────────────────────────────────────────────────────────────────────────
  // Respondre una pregunta
  // ────────────────────────────────────────────────────────────────────────────
  const respondre = useCallback(
    (tipusResposta, encertada, pregunta) => {
      if (tipusResposta === 'noEntra') {
        // No compta → simplement avança
        return
      }

      if (tipusResposta === 'mesConcreta') {
        // Obre enllaç extern → no avança
        return
      }

      // Resposta real
      const nouComptat = preguntesComptades + 1
      setPreguntesComptades(nouComptat)

      if (encertada) {
        const novaPuntuacio = puntuacio + 1
        setPuntuacio(novaPuntuacio)
      } else {
        setHistorialFallades((prev) => [...prev, pregunta])
      }
    },
    [preguntesComptades, puntuacio],
  )

  // ────────────────────────────────────────────────────────────────────────────
  // Avançar a la pregunta següent (o anar a resultats)
  // ────────────────────────────────────────────────────────────────────────────
  const seguentPregunta = useCallback(() => {
    const nouIndex = indexActual + 1
    if (nouIndex >= sessioPreguntes.length) {
      // Fi de la sessió → calcular missatge i anar a resultats
      const pct = preguntesComptades > 0 ? (puntuacio / preguntesComptades) * 100 : 0

      let tipus
      if (pct >= 80) tipus = 'alta'
      else if (pct >= 50) tipus = 'mitjana'
      else tipus = 'baixa'

      const llista = MISSATGES_NOTA[tipus]
      setMissatgeAnim(llista[Math.floor(Math.random() * llista.length)])

      // Actualitza millor puntuació
      if (puntuacio > millorPuntuacio) {
        setMillorPuntuacio(puntuacio)
        localStorage.setItem('millorPuntuacio', puntuacio)
      }

      setPantalla('results')
    } else {
      setIndexActual(nouIndex)
    }
  }, [indexActual, sessioPreguntes.length, preguntesComptades, puntuacio, millorPuntuacio])

  // ────────────────────────────────────────────────────────────────────────────
  // Reiniciar
  // ────────────────────────────────────────────────────────────────────────────
  const reiniciar = useCallback(() => {
    setPantalla('attract')
  }, [])

  const value = {
    nom: NOM_BROMA,
    pantalla,
    setPantalla,
    sessioPreguntes,
    indexActual,
    puntuacio,
    preguntesComptades,
    historialFallades,
    millorPuntuacio,
    missatgeAnim,
    iniciarSessio,
    respondre,
    seguentPregunta,
    reiniciar,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp ha d\'estar dins d\'AppProvider')
  return ctx
}
