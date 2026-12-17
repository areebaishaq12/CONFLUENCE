// A date as text, like "2026-10-19". Without an argument it gives TODAY's date.
// (We write it ourselves, because the built-in toISOString() can give yesterday's date
//  late at night in our time zone.)
//
// Careful: getMonth() counts from 0 (January = 0), so we add 1.

function todayString(date) {
  // If a date is given use it, otherwise use the current moment
  const now = date === undefined ? new Date() : date
  const year = now.getFullYear()
  const month = now.getMonth() + 1
  const day = now.getDate()
  const mm = month < 10 ? '0' + month : month
  const dd = day < 10 ? '0' + day : day
  return year + '-' + mm + '-' + dd
}

export default todayString