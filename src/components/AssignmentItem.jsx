// Shows ONE assignment. Everything it needs comes through props.
//
// IMPORTANT: "key" is NOT a prop. React keeps it for itself.
// So if the child needs the id, the parent must send it again as a normal prop: id={item.id}

function AssignmentItem(props) {
  // 2026-10-22  ->  22-10-2026
  // (cut the text at every '-', reverse the pieces, then join them again)
  const niceDate = props.deadline.split('-').reverse().join('-')

  return (
    <div className={props.done ? 'assignment-item done' : 'assignment-item'}>
      <div className="assignment-main">
        <h3 className="assignment-title">{props.title}</h3>
        <p className="assignment-meta">
          📚 {props.subject} &nbsp;•&nbsp; 📅 Due {niceDate}
        </p>
      </div>

      <span className={'badge badge-' + props.difficulty.toLowerCase()}>{props.difficulty}</span>

      {/* CHILD -> PARENT: when clicked, we call the functions the parent gave us */}
      <button className="done-btn" onClick={() => props.onToggle(props.id)}>
        {props.done ? 'Undo' : 'Mark done'}
      </button>

      <button className="delete-btn" onClick={() => props.onDelete(props.id)}>
        Delete
      </button>
    </div>
  )
}

export default AssignmentItem