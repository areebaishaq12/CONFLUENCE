// One row with a label, a value text and a bar.
//   props.label     -> the name on the left, e.g. "Machine Learning"
//   props.valueText -> the text on the right, e.g. "45 min"
//   props.percent   -> how full the bar is, from 0 to 100

function ProgressBar(props) {
  return (
    <div className="progress-row">
      <div className="progress-top">
        <span>{props.label}</span>
        <strong>{props.valueText}</strong>
      </div>

      <div className="timer-bar">
        <div className="timer-bar-fill" style={{ width: props.percent + '%' }}></div>
      </div>
    </div>
  )
}

export default ProgressBar