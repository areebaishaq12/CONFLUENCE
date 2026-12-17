// Shows the ranked study suggestions.
//   props.suggestions -> the list made by buildSuggestions (already sorted)

function SuggestionList(props) {
  if (props.suggestions.length === 0) {
    return <p className="suggestion-empty">No pending assignments, so nothing urgent to study 🎉</p>
  }

  return (
    <div className="suggestion-list">
      {props.suggestions.map((item, index) => (
        <div key={item.subject} className="suggestion-row">
          <span className="suggestion-rank">{index + 1}</span>

          <div className="suggestion-main">
            <p className="suggestion-subject">{item.subject}</p>
            <p className="suggestion-reason">
              {item.dueText} • {item.pendingCount} pending • {item.difficulty} • {item.studiedText} studied this week
            </p>
          </div>

          <div className="suggestion-score">
            <strong>{Math.round(item.probability * 100)}%</strong>
            <span className={'priority priority-' + item.label.toLowerCase()}>{item.label}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default SuggestionList