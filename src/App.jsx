import { useState } from 'react'
import Navbar from './components/Navbar'
import Dashboard from './Pages/Dashboard'
import Timetable from './Pages/Timetable'
import Assignments from './Pages/Assignments'
import FocusTimer from './Pages/FocusTimer'
import Progress from './Pages/Progress'
import useLocalStorage from './hooks/useLocalStorage'
import './App.css'

// The assignments we show the very first time (before anything is saved in the browser).
const sampleAssignments = [
  { id: 1, title: 'Logistic Regression assignment', subject: 'Machine Learning', deadline: '2026-10-22', difficulty: 'Hard', done: false },
  { id: 2, title: 'Build the Confluence dashboard', subject: 'Advanced Front End Development', deadline: '2026-10-24', difficulty: 'Medium', done: false },
  { id: 3, title: 'ER diagram', subject: 'Database Management System', deadline: '2026-10-20', difficulty: 'Easy', done: false },
]

function App() {
  // STATE: which page is open right now. It starts on the dashboard.
  const [currentPage, setCurrentPage] = useState('dashboard')

  // These two work exactly like useState, but the browser REMEMBERS them after a refresh.
  const [assignments, setAssignments] = useLocalStorage('confluence-assignments', sampleAssignments)

  // The finished focus sessions, like { id, subject, minutes, date }.
  const [studySessions, setStudySessions] = useLocalStorage('confluence-study-sessions', [])

  function handleNavigate(pageName) {
    setCurrentPage(pageName)
  }

  // [ ...list, newItem ] = "a copy of the old list, plus the new item at the end"
  function handleAddAssignment(newAssignment) {
    setAssignments([...assignments, newAssignment])
  }

  // Only the assignment with this id gets a NEW copy where done is flipped.
  function handleToggleAssignment(id) {
    setAssignments(
      assignments.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    )
  }

  // filter keeps everything EXCEPT the assignment with this id.
  function handleDeleteAssignment(id) {
    setAssignments(assignments.filter((item) => item.id !== id))
  }

  // Called by the Focus Timer when a session finishes.
  function handleSessionComplete(session) {
    setStudySessions([...studySessions, session])
  }

  // Delete all finished sessions.
  function handleClearSessions() {
    setStudySessions([])
  }

  // Decide which page to show. (The Focus Timer is handled separately, see below.)
  function renderPage() {
    if (currentPage === 'dashboard') {
      return <Dashboard assignments={assignments} studySessions={studySessions} />
    }
    if (currentPage === 'timetable') {
      return <Timetable />
    }
    if (currentPage === 'assignments') {
      return (
        <Assignments
          assignments={assignments}
          onAddAssignment={handleAddAssignment}
          onToggleAssignment={handleToggleAssignment}
          onDeleteAssignment={handleDeleteAssignment}
        />
      )
    }
    if (currentPage === 'focus') {
      return null // the Focus Timer is drawn below
    }
    if (currentPage === 'progress') {
      return <Progress assignments={assignments} studySessions={studySessions} />
    }
    return <p className="coming-soon">The {currentPage} page is coming soon...</p>
  }

  return (
    <div className="app">
      <h1 className="app-title">🎓 Confluence</h1>

      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="app-main">
        {renderPage()}

        {/* The Focus Timer stays ALWAYS on the screen, we only hide it with display: none.
            Why? If it disappeared when we change page, a running timer would be lost. */}
        <div style={{ display: currentPage === 'focus' ? 'block' : 'none' }}>
          <FocusTimer
            sessions={studySessions}
            onSessionComplete={handleSessionComplete}
            onClearSessions={handleClearSessions}
          />
        </div>
      </main>
    </div>
  )
}

export default App