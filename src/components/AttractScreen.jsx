import { useState } from 'react'
import { useApp } from '../context/AppContext'
import styles from './AttractScreen.module.css'

const QUANTITATS = [5, 10, 15, 20, 'totes']

export default function AttractScreen() {
  const { pantalla, setPantalla, iniciarSessio } = useApp()
  const [nomInput, setNomInput] = useState('')

  const handleComenca = (e) => {
    e.preventDefault()
    setPantalla('joke')
    // Després de 2.5s, passa a selecció de sessió
    setTimeout(() => setPantalla('session'), 2600)
  }

  if (pantalla === 'joke') {
    return (
      <div className={`${styles.screen} ${styles.jokeScreen}`}>
        <div className={styles.jokeCard}>
          <span className={styles.jokeEmoji}>😏</span>
          <p className={styles.jokeLine1}>
            Mmm... <strong>{nomInput || '?'}</strong>? No, mejor te llamaremos…
          </p>
          <p className={styles.jokeName}>Caflona</p>
          <p className={styles.jokeLine2}>
            Vinga <strong>Caflona</strong>, anem a petar-ho! 💥
          </p>
        </div>
      </div>
    )
  }

  if (pantalla === 'session') {
    return (
      <div className={`${styles.screen} ${styles.sessionScreen}`}>
        <div className={styles.card}>
          <p className={styles.sessionTitle}>
            Quantes preguntes vols fer avui, <span className={styles.nomHl}>Caflona</span>?
          </p>
          <div className={styles.quantitatGrid}>
            {QUANTITATS.map((q) => (
              <button
                key={q}
                className={styles.quantitatBtn}
                onClick={() => iniciarSessio(q)}
              >
                {q === 'totes' ? 'Totes (50)' : q}
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Pantalla attract per defecte
  return (
    <div className={styles.screen}>
      <div className={styles.card}>
        <div className={styles.badge}>Ciències Socials · 4t ESO</div>

        <h1 className={styles.title}>
          Tema 7
          <span className={styles.titleSub}>La Guerra Civil Espanyola</span>
        </h1>

        <p className={styles.subtitle}>
          Estudia, practica i supera l'examen. Tu pots, Caflona! 💪
        </p>

        <form onSubmit={handleComenca} className={styles.form}>
          <label className={styles.label} htmlFor="nom-input">
            Com et dius?
          </label>
          <input
            id="nom-input"
            className={styles.input}
            type="text"
            placeholder="Escriu el teu nom..."
            value={nomInput}
            onChange={(e) => setNomInput(e.target.value)}
            autoComplete="off"
          />
          <button type="submit" className={styles.btnComenca}>
            Comença! 🚀
          </button>
        </form>

        <div className={styles.stats}>
          <div className={styles.statItem}>
            <span className={styles.statNum}>50</span>
            <span className={styles.statLabel}>preguntes</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNum}>11</span>
            <span className={styles.statLabel}>subtemes</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNum}>🎯</span>
            <span className={styles.statLabel}>feedback immediat</span>
          </div>
        </div>
      </div>

      <footer className={styles.footer}>
        Prof. Oriol Camprubí · Tema 7: Una època convulsa
      </footer>
    </div>
  )
}
