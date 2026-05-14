import { useApp } from '../context/AppContext'
import Question from './Question'
import ProgressBar from './ProgressBar'
import styles from './TestScreen.module.css'

export default function TestScreen() {
  const {
    nom,
    sessioPreguntes,
    indexActual,
    puntuacio,
    preguntesComptades,
    seguentPregunta,
  } = useApp()

  const pregunta = sessioPreguntes[indexActual]
  const total = sessioPreguntes.length

  if (!pregunta) return null

  return (
    <div className={styles.screen}>
      {/* Capçalera */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.nomChip}>👋 {nom}</span>
        </div>
        <div className={styles.headerCenter}>
          <span className={styles.comptador}>
            {indexActual + 1} <span className={styles.comptadorSep}>/</span> {total}
          </span>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.puntuacioChip}>
            ⭐ {puntuacio}
            {preguntesComptades > 0 && (
              <span className={styles.pctPetit}>
                {' '}({Math.round((puntuacio / preguntesComptades) * 100)}%)
              </span>
            )}
          </span>
        </div>
      </header>

      {/* Barra de progrés */}
      <div className={styles.progressWrapper}>
        <ProgressBar actual={indexActual} total={total} />
      </div>

      {/* Pregunta */}
      <main className={styles.main}>
        <Question
          key={pregunta.id}
          pregunta={pregunta}
          onAvanca={seguentPregunta}
        />
      </main>
    </div>
  )
}
