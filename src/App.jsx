import { usePreguntes } from './hooks/usePreguntes'
import { AppProvider, useApp } from './context/AppContext'
import AttractScreen from './components/AttractScreen'
import TestScreen from './components/TestScreen'
import ResultsScreen from './components/ResultsScreen'
import styles from './App.module.css'

function AppContent() {
  const { pantalla } = useApp()

  return (
    <div className={styles.app}>
      {(pantalla === 'attract' || pantalla === 'joke' || pantalla === 'session') && (
        <AttractScreen />
      )}
      {pantalla === 'test' && <TestScreen />}
      {pantalla === 'results' && <ResultsScreen />}
    </div>
  )
}

export default function App() {
  const { preguntes, loading, error } = usePreguntes()

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
        <p>Carregant les preguntes…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.error}>
        <p>❌ Error: {error}</p>
        <p>Comprova que el fitxer <code>public/preguntes.json</code> existeix i és vàlid.</p>
      </div>
    )
  }

  return (
    <AppProvider totesPreguntesOriginals={preguntes}>
      <AppContent />
    </AppProvider>
  )
}
