import { useState, useEffect } from 'react'
import Card from '../components/Card'
import SuggestionList from '../components/SuggetionList'
import formatMinutes from '../utils/formatMinutes'
import todayString from '../utils/dates'
import buildSuggestions from '../AI/buildSuggetions'
import getClassesToday from '../utils/getClassesToday'
import timetable from '../data/timetableData'

// Dashboard receives from App:
//   props.assignments   -> the list of assignments
//   props.studySessions -> the list of finished focus sessions
// so the cards show REAL numbers.

function Dashboard(props) {
  // The clock lives in STATE and is refreshed every 30 seconds,
  // so "Now / Next" and the suggestions stay correct while the dashboard is open.
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const intervalId = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(intervalId) // stop the clock when we leave the Dashboard
  }, [])

  // filter keeps only the items for which the condition is true
  const pendingCount = props.assignments.filter((item) => item.done === false).length
  const doneCount = props.assignments.length - pendingCount

  // Add up the minutes of all finished sessions with a normal loop
  let totalMinutes = 0
  for (let i = 0; i < props.studySessions.length; i++) {
    totalMinutes = totalMinutes + props.studySessions[i].minutes
  }

  // 45 -> "45 min", 90 -> "1.5 h"
  const studyText = formatMinutes(totalMinutes)
  const sessionCount = props.studySessions.length
  const sessionText = sessionCount + (sessionCount === 1 ? ' session' : ' sessions')

  // Today's classes, taken from the real timetable (My Timetable) and the real clock
  const classesToday = getClassesToday(timetable['My Timetable'], now)

  // THE ML PART: ask the trained model how urgent each subject is
  const suggestions = buildSuggestions(props.assignments, props.studySessions, todayString(now))

  return (
    <div>
      <h2 className="page-heading">Welcome back, Student 👋</h2>

      <div className="card-row">
        <Card title="Classes today" value={classesToday.count} subtitle={classesToday.subtitle} />
        <Card title="Pending assignments" value={pendingCount} subtitle={doneCount + ' completed'} />
        <Card title="Study time" value={studyText} subtitle={sessionText} />
      </div>

      <div className="suggestion-box">
        <h3>🧠 Smart Study Suggestions</h3>
        <p className="suggestion-note">
          Ranked by a logistic regression model trained in Python on simulated data.
        </p>
        <SuggestionList suggestions={suggestions} />
      </div>
    </div>
  )
}

export default Dashboard