// Shows ONE class. It receives its information through props.

function ClassCard(props) {
  return (
    <div className="class-card">
      <div className="class-time">
        <span className="class-time-start">{props.start}</span>
        <span className="class-time-end">{props.end}</span>
      </div>

      <div className="class-info">
        <h3 className="class-subject">{props.subject}</h3>
        <p className="class-room">📍 {props.room}</p>

        {/* TERNARY: show the teacher line only if a teacher name was given */}
        {props.teacher ? <p className="class-teacher">👤 {props.teacher}</p> : null}
      </div>
    </div>
  )
}

export default ClassCard