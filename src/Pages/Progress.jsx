import Card from '../components/Card'
import ProgressBar from '../components/ProgressBar'
import subjects from '../data/subjects'
import formatMinutes from '../utils/formatMinutes'

// This page receives from App (parent):
//   props.assignments   -> the list of assignments
//   props.studySessions -> the list of finished focus sessions
// It only READS them and calculates numbers. It never changes them.

function Progress(props) {
  // ---------- Assignments ----------
  const totalAssignments = props.assignments.length
  const doneAssignments = props.assignments.filter((item) => item.done === true).length
  const donePercent = totalAssignments === 0 ? 0 : Math.round((doneAssignments / totalAssignments) * 100)

  // ---------- Study time ----------
  // Add up the minutes of ONE subject with a normal loop
  function minutesForSubject(subjectName) {
    let total = 0
    for (let i = 0; i < props.studySessions.length; i++) {
      if (props.studySessions[i].subject === subjectName) {
        total = total + props.studySessions[i].minutes
      }
    }
    return total
  }

  // Total minutes of all subjects, and the biggest single subject (to scale the bars)
  let totalMinutes = 0
  let biggestMinutes = 0
  for (let i = 0; i < subjects.length; i++) {
    const minutes = minutesForSubject(subjects[i])
    totalMinutes = totalMinutes + minutes
    if (minutes > biggestMinutes) {
      biggestMinutes = minutes
    }
  }

  // ---------- Pending assignments of one subject ----------
  function pendingForSubject(subjectName) {
    return props.assignments.filter(
      (item) => item.subject === subjectName && item.done === false
    ).length
  }

  // Keep only the subjects that still have pending work
  const subjectsWithPending = subjects.filter((name) => pendingForSubject(name) > 0)

  return (
    <div>
      <h2 className="page-heading">Progress</h2>

      <div className="card-row">
        <Card
          title="Assignments done"
          value={doneAssignments + ' / ' + totalAssignments}
          subtitle={donePercent + '% completed'}
        />
        <Card
          title="Total study time"
          value={formatMinutes(totalMinutes)}
          subtitle={props.studySessions.length + ' focus sessions'}
        />
      </div>

      {/* ---------- Assignment completion ---------- */}
      <div className="progress-section">
        <h3 className="section-title">Assignment completion</h3>
        <ProgressBar
          label="Completed"
          valueText={doneAssignments + ' of ' + totalAssignments}
          percent={donePercent}
        />
      </div>

      {/* ---------- Study time by subject ---------- */}
      <div className="progress-section">
        <h3 className="section-title">Study time by subject</h3>

        {totalMinutes === 0 ? (
          <p className="empty-note">Finish a focus session and your study time will appear here.</p>
        ) : null}

        {subjects.map((name) => {
          const minutes = minutesForSubject(name)
          const percent = biggestMinutes === 0 ? 0 : (minutes / biggestMinutes) * 100
          return (
            <ProgressBar key={name} label={name} valueText={formatMinutes(minutes)} percent={percent} />
          )
        })}
      </div>

      {/* ---------- Pending assignments by subject ---------- */}
      <div className="progress-section">
        <h3 className="section-title">Pending assignments by subject</h3>

        {subjectsWithPending.length === 0 ? (
          <p className="empty-note">All caught up! No pending assignments 🎉</p>
        ) : (
          subjectsWithPending.map((name) => (
            <div key={name} className="pending-row">
              <span>{name}</span>
              <strong>{pendingForSubject(name)}</strong>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Progress