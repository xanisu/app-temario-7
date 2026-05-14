import { useState } from 'react'
import { useApp } from '../context/AppContext'
import styles from './ResultsScreen.module.css'

export default function ResultsScreen() {
  const {
    nom,
    puntuacio,
    preguntesComptades,
    historialFallades,
    missatgeAnim,
    millorPuntuacio,
    reiniciar,
  } = useApp()

  const [veientFallades, setVeientFallades] = useState(false)

  const pct = preguntesComptades > 0
    ? Math.round((puntuacio / preguntesComptades) * 100)
    : 0

  const getNivell = () => {
    if (pct >= 80) return { emoji: '🌟', color: '#22c55e', label: 'Excel·lent' }
    if (pct >= 60) return { emoji: '💪', color: '#f59e0b', label: 'Bé' }
    if (pct >= 40) return { emoji: '📚', color: '#f97316', label: 'Segueix practicant' }
    return { emoji: '✨', color: '#ef4444', label: 'Cal repassar més' }
  }

  const nivell = getNivell()

  if (veientFallades) {
    return (
      <div className={styles.screen}>
        <div className={styles.card}>
          <h2 className={styles.falladesTitle}>Preguntes fallades ❌</h2>
          {historialFallades.length === 0 ? (
            <p className={styles.capFallada}>Cap! Ets una gènia, Caflona 🎉</p>
          ) : (
            <ul className={styles.falladesLlista}>
              {historialFallades.map((p) => (
                <li key={p.id} className={styles.falladaItem}>
                  <p className={styles.falladaPregunta}>{p.pregunta}</p>
                  <p className={styles.falladaResposta}>
                    ✅ <strong>{p.opcions_reals.find((o) => o.correcta)?.text}</strong>
                  </p>
                  <p className={styles.falladaExplicacio}>{p.explicacio}</p>
                </li>
              ))}
            </ul>
          )}
          <button className={styles.btnTornar} onClick={() => setVeientFallades(false)}>
            ← Tornar als resultats
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.screen}>
      <div className={styles.card}>
        {/* Nota gran */}
        <div className={styles.cercleNota} style={{ borderColor: nivell.color }}>
          <span className={styles.cercleEmoji}>{nivell.emoji}</span>
          <span className={styles.cerclePct} style={{ color: nivell.color }}>{pct}%</span>
          <span className={styles.cercleLabel}>{nivell.label}</span>
        </div>

        <h1 className={styles.titolResultats}>Resultats</h1>

        <p className={styles.resum}>
          Has encertat{' '}
          <strong className={styles.resaltEncerts}>{puntuacio}</strong>{' '}
          de{' '}
          <strong>{preguntesComptades}</strong>{' '}
          preguntes comptabilitzades
        </p>

        {/* Millor puntuació */}
        {millorPuntuacio > 0 && (
          <p className={styles.millorPuntuacio}>
            🏆 Millor puntuació: <strong>{millorPuntuacio}</strong> encerts
          </p>
        )}

        {/* Missatge d'ànim */}
        <div className={styles.missatgeBox}>
          <p className={styles.missatgeText}>{missatgeAnim}</p>
        </div>

        {/* Botons */}
        <div className={styles.botons}>
          <button className={styles.btnReinicia} onClick={reiniciar}>
            🔄 Tornar a començar
          </button>
          {historialFallades.length > 0 && (
            <button
              className={styles.btnFallades}
              onClick={() => setVeientFallades(true)}
            >
              ❌ Veure les {historialFallades.length} fallades
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
