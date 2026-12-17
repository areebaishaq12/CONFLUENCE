import subjects from '../data/subjects'
import predictPriority from './predictPriority'
import daysBetween from '../utils/daysBetween'
import formatMinutes from '../utils/formatMinutes'

// This file turns the app's data (assignments + study sessions) into the 4 numbers
// the ML model needs, for EVERY subject that still has pending work.
// Then it asks the model how urgent each subject is, and sorts the subjects.

// The model was trained on these ranges (see make_dataset.py).
// Outside them it has never seen any data, so we keep every number inside the range.
//   days_left 0..14   pending_tasks 1..5   difficulty 1..3   hours_studied_week 0..10
function limit(value, smallest, biggest) {
  if (value < smallest) {
    return smallest
  }
  if (value > biggest) {
    return biggest
  }
  return value
}

const difficultyNumber = { Easy: 1, Medium: 2, Hard: 3 }

function priorityLabel(probability) {
  if (probability >= 0.7) {
    return 'HIGH'
  }
  if (probability >= 0.4) {
    return 'MEDIUM'
  }
  return 'NORMAL'
}

function dueText(daysLeft) {
  if (daysLeft < 0) {
    return 'Overdue by ' + -daysLeft + (daysLeft === -1 ? ' day' : ' days')
  }
  if (daysLeft === 0) {
    return 'Due today'
  }
  if (daysLeft === 1) {
    return 'Due tomorrow'
  }
  return 'Due in ' + daysLeft + ' days'
}

// today = text like "2026-10-19"
function buildSuggestions(assignments, studySessions, today) {
  const suggestions = []

  for (let s = 0; s < subjects.length; s++) {
    const subject = subjects[s]

    // Only the assignments of this subject that are NOT done
    const pending = assignments.filter((item) => item.subject === subject && item.done === false)

    // Nothing pending: nothing to suggest for this subject
    if (pending.length === 0) {
      continue
    }

    // days_left = days until the NEAREST deadline, difficulty = the HARDEST pending assignment
    let daysLeft = daysBetween(today, pending[0].deadline)
    let hardestName = pending[0].difficulty
    for (let i = 1; i < pending.length; i++) {
      const days = daysBetween(today, pending[i].deadline)
      if (days < daysLeft) {
        daysLeft = days
      }
      if (difficultyNumber[pending[i].difficulty] > difficultyNumber[hardestName]) {
        hardestName = pending[i].difficulty
      }
    }

    // hours_studied_week = minutes studied for this subject in the last 7 days (today + the 6 days before)
    let minutes = 0
    for (let i = 0; i < studySessions.length; i++) {
      const session = studySessions[i]
      if (session.subject === subject && session.date) {
        const daysAgo = daysBetween(session.date, today)
        if (daysAgo >= 0 && daysAgo <= 6) {
          minutes = minutes + session.minutes
        }
      }
    }

    // The 4 numbers for the model, in the SAME order as in the notebook
    const features = [
      limit(daysLeft, 0, 14),
      limit(pending.length, 1, 5),
      difficultyNumber[hardestName],
      limit(minutes / 60, 0, 10),
    ]

    const probability = predictPriority(features)

    suggestions.push({
      subject: subject,
      probability: probability,
      label: priorityLabel(probability),
      features: features,
      dueText: dueText(daysLeft),
      pendingCount: pending.length,
      difficulty: hardestName,
      studiedText: formatMinutes(minutes),
    })
  }

  // Highest probability first
  suggestions.sort((a, b) => b.probability - a.probability)

  return suggestions
}

export default buildSuggestions