// Looks at the timetable and tells us about TODAY:
//   count    -> how many classes there are today
//   subtitle -> a short sentence: "Now: ...", "Next: ..." or "All done for today"
//
//   weekTimetable -> one timetable, like timetable['My Timetable']  (days -> list of classes)
//   now           -> the current date and time, like new Date()

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

// "10:50" -> 650   (minutes since midnight, so we can compare times with < and >)
function toMinutes(text) {
  const parts = text.split(':')
  return Number(parts[0]) * 60 + Number(parts[1])
}

function getClassesToday(weekTimetable, now) {
  // getDay() gives 0 for Sunday, 1 for Monday ... 6 for Saturday
  const todayName = dayNames[now.getDay()]

  // The timetable has no Saturday/Sunday, so for those days we use an empty list
  let classes = weekTimetable[todayName]
  if (classes === undefined) {
    classes = []
  }

  if (classes.length === 0) {
    return { count: 0, subtitle: 'No classes today 🎉' }
  }

  const nowMinutes = now.getHours() * 60 + now.getMinutes()

  // Is a class running right now?
  for (let i = 0; i < classes.length; i++) {
    if (nowMinutes >= toMinutes(classes[i].start) && nowMinutes < toMinutes(classes[i].end)) {
      return { count: classes.length, subtitle: 'Now: ' + classes[i].subject + ' until ' + classes[i].end }
    }
  }

  // Otherwise: which class starts next?
  for (let i = 0; i < classes.length; i++) {
    if (toMinutes(classes[i].start) > nowMinutes) {
      return { count: classes.length, subtitle: 'Next: ' + classes[i].subject + ', ' + classes[i].start }
    }
  }

  return { count: classes.length, subtitle: 'All done for today ✅' }
}

export default getClassesToday