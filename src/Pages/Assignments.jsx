import { useState } from 'react'
import AssignmentItem from '../components/AssignmentItem'
import subjects from '../data/subjects'

// This page receives from App (parent):
//   props.assignments          -> the list of all assignments
//   props.onAddAssignment      -> a function to add a new one
//   props.onToggleAssignment   -> a function to tick / untick one
//   props.onDeleteAssignment   -> a function to delete one

function Assignments(props) {
  // One state for EACH form field. This is called a "controlled" form:
  // React remembers what is typed, and the input just shows what React remembers.
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState(subjects[0])
  const [deadline, setDeadline] = useState('')
  const [difficulty, setDifficulty] = useState('Medium')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page

    // Check the form first
    if (title.trim() === '' || deadline === '') {
      setError('Please write a title and choose a deadline.')
      return
    }

    // Build the new assignment and give it to the parent (App)
    props.onAddAssignment({
      id: Date.now(), // the current time in milliseconds: a number that is different every time
      title: title.trim(),
      subject: subject,
      deadline: deadline,
      difficulty: difficulty,
      done: false,
    })

    // Clear the form
    setTitle('')
    setDeadline('')
    setError('')
  }

  // Count how many are not done yet
  const pendingCount = props.assignments.filter((item) => item.done === false).length
  const doneCount = props.assignments.length - pendingCount

  return (
    <div>
      <h2 className="page-heading">Assignments</h2>

      {/* ---------- FORM ---------- */}
      <form className="assignment-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Title</span>
          <input
            type="text"
            placeholder="e.g. Chapter 3 homework"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>

        <label className="field">
          <span>Subject</span>
          <select value={subject} onChange={(event) => setSubject(event.target.value)}>
            {subjects.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Deadline</span>
          <input
            type="date"
            value={deadline}
            onChange={(event) => setDeadline(event.target.value)}
          />
        </label>

        <label className="field">
          <span>Difficulty</span>
          <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </label>

        {/* TERNARY: show the error only if there is one */}
        {error ? <p className="form-error">{error}</p> : null}

        <button type="submit" className="add-btn">
          + Add assignment
        </button>
      </form>

      {/* ---------- LIST ---------- */}
      <p className="assignments-count">
        {pendingCount} pending • {doneCount} done
      </p>

      <div className="assignment-list">
        {props.assignments.length === 0 ? (
          <p className="empty-day">No assignments yet. Add one above!</p>
        ) : (
          props.assignments.map((item) => (
            <AssignmentItem
              key={item.id}
              id={item.id}
              title={item.title}
              subject={item.subject}
              deadline={item.deadline}
              difficulty={item.difficulty}
              done={item.done}
              onToggle={props.onToggleAssignment}
              onDelete={props.onDeleteAssignment}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default Assignments