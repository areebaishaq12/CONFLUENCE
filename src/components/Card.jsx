// A reusable card. We write it ONCE and use it many times with different props.

function Card(props) {
  return (
    <div className="card">
      <p className="card-title">{props.title}</p>
      <h2 className="card-value">{props.value}</h2>
      <p className="card-subtitle">{props.subtitle}</p>
    </div>
  )
}

export default Card