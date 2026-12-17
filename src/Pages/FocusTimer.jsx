import { useState, useEffect } from 'react'
import subjects from '../data/subjects'
import todayString from '../utils/dates'

// The lengths (in minutes) we can choose. "1" is only there so you can test quickly.
const durations = [1, 15, 25, 45, 60]

// 125 seconds  ->  "02:05"
function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  const mm = mins < 10 ? '0' + mins : mins
  const ss = secs < 10 ? '0' + secs : secs
  return mm + ':' + ss
}

// This page receives from App (parent):
//   props.sessions           -> the list of finished study sessions
//   props.onSessionComplete  -> a function we call when a session finishes
//   props.onClearSessions    -> a function that deletes all finished sessions

function FocusTimer(props) {
  const { sessions, onSessionComplete, onClearSessions } = props

  const [subject, setSubject] = useState(subjects[0])
  const [minutes, setMinutes] = useState(25)
  const [secondsLeft, setSecondsLeft] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [endTime, setEndTime] = useState(0) // the clock time (in milliseconds) when the timer must end
  const [message, setMessage] = useState('')

  // useEffect = "run this code AFTER the screen is drawn, and again whenever something in the [list] at the end changes".
  //
  // While the timer is running, we check the clock every half second.
  // We do not simply subtract 1 each time, because browsers slow down timers in background tabs.
  // Comparing with the real clock (Date.now) keeps the time correct even then.
  useEffect(() => {
    if (isRunning === false) {
      return
    }

    let finished = false // makes sure the session is saved only ONE time

    const intervalId = setInterval(() => {
      if (finished) {
        return
      }

      const left = Math.round((endTime - Date.now()) / 1000)

      if (left > 0) {
        setSecondsLeft(left)
      } else {
        // The time is over: the session is finished
        finished = true
        setIsRunning(false)
        setSecondsLeft(minutes * 60)
        setMessage('🎉 Session complete! ' + minutes + ' min of ' + subject + ' saved.')
        onSessionComplete({
          id: Date.now(),
          subject: subject,
          minutes: minutes,
          date: todayString(), // for example "2026-10-19"
        })
      }
    }, 500)

    // This returned function is the "clean up": it stops the old interval when the effect runs again
    // or when the timer is paused.
    return () => clearInterval(intervalId)
  }, [isRunning, endTime, minutes, subject, onSessionComplete])

  function handleChooseDuration(chosenMinutes) {
    setMinutes(chosenMinutes)
    setSecondsLeft(chosenMinutes * 60)
    setMessage('')
  }

  function handleStart() {
    setMessage('')
    setEndTime(Date.now() + secondsLeft * 1000)
    setIsRunning(true)
  }

  function handlePause() {
    setIsRunning(false)
  }

  function handleReset() {
    setIsRunning(false)
    setSecondsLeft(minutes * 60)
    setMessage('')
  }

  // Ask first, because deleting cannot be undone.
  function handleClear() {
    if (window.confirm('Delete all finished sessions?')) {
      onClearSessions()
    }
  }

  const totalSeconds = minutes * 60
  const percentDone = ((totalSeconds - secondsLeft) / totalSeconds) * 100
  const hasStarted = secondsLeft < totalSeconds

  return (
    <div>
      <h2 className="page-heading">Focus Timer</h2>

      <div className="timer-card">
        <label className="field">
          <span>What are you studying?</span>
          <select
            value={subject}
            disabled={isRunning}
            onChange={(event) => setSubject(event.target.value)}
          >
            {subjects.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>

        <div>
          <p className="tab-label">Duration (minutes)</p>
          <div className="day-tabs">
            {durations.map((value) => (
              <button
                key={value}
                disabled={isRunning}
                className={minutes === value ? 'day-btn active' : 'day-btn'}
                onClick={() => handleChooseDuration(value)}
              >
                {value}
              </button>
            ))}
          </div>
        </div>

        <p className="timer-display">{formatTime(secondsLeft)}</p>

        <div className="timer-bar">
          <div className="timer-bar-fill" style={{ width: percentDone + '%' }}></div>
        </div>

        <div className="timer-controls">
          {isRunning ? (
            <button className="add-btn" onClick={handlePause}>
              Pause
            </button>
          ) : (
            <button className="add-btn" onClick={handleStart}>
              {hasStarted ? 'Resume' : 'Start'}
            </button>
          )}

          <button className="done-btn" onClick={handleReset}>
            Reset
          </button>
        </div>

        {message ? <p className="session-message">{message}</p> : null}
      </div>

      <div className="sessions-header">
        <p className="assignments-count">Finished sessions: {sessions.length}</p>

        {/* TERNARY: the Clear button is shown only when there is something to clear */}
        {sessions.length > 0 ? (
          <button className="clear-btn" onClick={handleClear}>
            Clear all
          </button>
        ) : null}
      </div>

      <div className="assignment-list">
        {sessions.length === 0 ? (
          <p className="empty-day">No finished sessions yet. Start the timer!</p>
        ) : (
          sessions.map((item) => (
            <div key={item.id} className="session-row">
              <span>📚 {item.subject}</span>
              <span className="session-date">📅 {item.date}</span>
              <strong>{item.minutes} min</strong>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default FocusTimer