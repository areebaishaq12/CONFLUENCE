// Navbar receives two props from App:
//   props.currentPage -> which page is open (so we can highlight its button)
//   props.onNavigate  -> a function; calling it tells App to change the page

function Navbar(props) {
  return (
    <nav className="navbar">
      <button
        className={props.currentPage === 'dashboard' ? 'nav-btn active' : 'nav-btn'}
        onClick={() => props.onNavigate('dashboard')}
      >
        Dashboard
      </button>

      <button
        className={props.currentPage === 'timetable' ? 'nav-btn active' : 'nav-btn'}
        onClick={() => props.onNavigate('timetable')}
      >
        Timetable
      </button>

      <button
        className={props.currentPage === 'assignments' ? 'nav-btn active' : 'nav-btn'}
        onClick={() => props.onNavigate('assignments')}
      >
        Assignments
      </button>

      <button
        className={props.currentPage === 'focus' ? 'nav-btn active' : 'nav-btn'}
        onClick={() => props.onNavigate('focus')}
      >
        Focus Timer
      </button>

      <button
        className={props.currentPage === 'progress' ? 'nav-btn active' : 'nav-btn'}
        onClick={() => props.onNavigate('progress')}
      >
        Progress
      </button>
    </nav>
  )
}

export default Navbar