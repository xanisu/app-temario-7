import { useState, useMemo } from 'react'
import { useApp } from '../context/AppContext'
import { shuffle } from '../utils/shuffle'
import styles from './Question.module.css'

const OPCIO_NO_ENTRA = { text: 'Això no entra al temari', tipus: 'noEntra' }
const OPCIO_MES_INFO = { text: 'Vull més informació sobre això', tipus: 'mesInfo' }

export default function Question({ pregunta, onAvanca }) {
  const { respondre } = useApp()
  const [estat, setEstat] = useState('esperant') // esperant | respost | noEntra
  const [opcioTriada, setOpcioTriada] = useState(null)
  const [imatgeError, setImatgeError] = useState(false)

  // Barreja les 3 opcions reals una sola vegada per render
  const opcionsBarrejades = useMemo(() => {
    const reals = shuffle(pregunta.opcions_reals).map((o) => ({
      ...o,
      tipus: 'real',
    }))
    return [...reals, OPCIO_NO_ENTRA, OPCIO_MES_INFO]
  }, [pregunta.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleOpcio = (opcio) => {
    if (estat === 'respost') return // ja ha respost

    if (opcio.tipus === 'mesInfo') {
      window.open(pregunta.enllac_info, '_blank', 'noopener,noreferrer')
      return // no avança
    }

    if (opcio.tipus === 'noEntra') {
      respondre('noEntra', false, pregunta)
      setEstat('noEntra')
      setOpcioTriada(opcio)
      setTimeout(onAvanca, 600)
      return
    }

    // Resposta real
    setOpcioTriada(opcio)
    setEstat('respost')
    respondre('real', opcio.correcta, pregunta)
  }

  const getOpcioClasse = (opcio) => {
    const base = styles.opcioBtn

    if (opcio.tipus === 'noEntra') {
      return `${base} ${styles.opcioBtnNoEntra} ${estat === 'noEntra' && opcioTriada === opcio ? styles.noEntraTriada : ''}`
    }
    if (opcio.tipus === 'mesInfo') {
      return `${base} ${styles.opcioBtnInfo}`
    }

    // Opció real
    if (estat !== 'respost') return base

    if (opcio === opcioTriada) {
      return `${base} ${opcio.correcta ? styles.correcta : styles.incorrecta}`
    }
    if (opcio.correcta) {
      return `${base} ${styles.correctaHidden}` // mostra la correcta en verd
    }
    return `${base} ${styles.dimmed}`
  }

  const correctaObj = pregunta.opcions_reals.find((o) => o.correcta)

  return (
    <div className={styles.wrapper}>
      {/* Imatge */}
      {!imatgeError && pregunta.imatge && (
        <div className={styles.imatgeWrapper}>
          <img
            src={pregunta.imatge}
            alt={pregunta.imatge_alt}
            className={styles.imatge}
            loading="lazy"
            onError={() => setImatgeError(true)}
          />
          {pregunta.imatge_alt && (
            <p className={styles.imatgePeu}>{pregunta.imatge_alt}</p>
          )}
        </div>
      )}

      {/* Text de la pregunta */}
      <p className={styles.textPregunta}>{pregunta.pregunta}</p>

      {/* Opcions */}
      <div className={styles.opcions}>
        {opcionsBarrejades.map((opcio, idx) => (
          <button
            key={idx}
            className={getOpcioClasse(opcio)}
            onClick={() => handleOpcio(opcio)}
            disabled={estat === 'respost' && opcio.tipus !== 'mesInfo'}
          >
            {opcio.tipus === 'mesInfo' && <span className={styles.infoIcon}>🔗</span>}
            {opcio.tipus === 'noEntra' && <span className={styles.noEntraIcon}>🚫</span>}
            {opcio.text}
          </button>
        ))}
      </div>

      {/* Feedback */}
      {estat === 'respost' && (
        <div
          className={`${styles.feedback} ${
            opcioTriada?.correcta ? styles.feedbackCorrecte : styles.feedbackError
          }`}
        >
          <p className={styles.feedbackIcon}>
            {opcioTriada?.correcta ? '✅' : '❌'}
          </p>
          {!opcioTriada?.correcta && (
            <p className={styles.feedbackCorrecta}>
              La resposta correcta era: <strong>{correctaObj?.text}</strong>
            </p>
          )}
          <p className={styles.feedbackExplicacio}>{pregunta.explicacio}</p>

          <button className={styles.btnSeguent} onClick={onAvanca}>
            Següent →
          </button>
        </div>
      )}
    </div>
  )
}
