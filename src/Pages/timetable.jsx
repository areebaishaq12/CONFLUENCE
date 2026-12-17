import { useState } from 'react'
import timetable from '../data/timetableData'
import ClassCard from '../components/ClassCard'

// The names of the timetable buttons and the day buttons.
const sections = ['My Timetable', 'IET-5-I', 'IET-5-L']
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

function Timetable() {
  // STATE 1: which timetable is selected. STATE 2: which day is selected.
  const [selectedSection, setSelectedSection] = useState('My Timetable')
  const [selectedDay, setSelectedDay] = useState('Monday')

  // First choose the timetable, then choose the day inside it.
  // Example: timetable['My Timetable']['Tuesday'] is the list of my Tuesday classes.
  const classesOfDay = timetable[selectedSection][selectedDay]

  return (
    <div>
      <h2 className="page-heading">Timetable</h2>

      {/* Timetable buttons: .map() makes ONE button for EVERY name in the sections list */}
      <div className="tab-group">
        <p className="tab-label">View</p>
        <div className="day-tabs">
          {sections.map((section) => (
            <button
              key={section}
              className={selectedSection === section ? 'day-btn active' : 'day-btn'}
              onClick={() => setSelectedSection(section)}
            >
              {section}
            </button>
          ))}
        </div>
      </div>

      {/* Day buttons: same idea with the days list */}
      <div className="tab-group">
        <p className="tab-label">Day</p>
        <div className="day-tabs">
          {days.map((day) => (
            <button
              key={day}
              className={selectedDay === day ? 'day-btn active' : 'day-btn'}
              onClick={() => setSelectedDay(day)}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      <div className="class-list">
        {/* TERNARY: if there are no classes show a message, otherwise show the class cards */}
        {classesOfDay.length === 0 ? (
          <p className="empty-day">No classes on {selectedDay} 🎉</p>
        ) : (
          classesOfDay.map((item) => (
            <ClassCard
              key={item.id}
              subject={item.subject}
              start={item.start}
              end={item.end}
              room={item.room}
              teacher={item.teacher}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default Timetable