// How many days are there from one date to another? The dates are text like "2026-10-19".
//
//   daysBetween('2026-10-19', '2026-10-22')  ->  3   (the second date is 3 days later)
//   daysBetween('2026-10-22', '2026-10-19')  -> -3   (the second date is in the past)
//
// Date.UTC(year, month, day) gives the date as a number of milliseconds.
// (Month counts from 0, so we subtract 1.) Dividing by 86400000 (milliseconds in one day)
// gives whole days. We use UTC so summer/winter clock changes cannot spoil the count.

function toDayNumber(text) {
  const parts = text.split('-')
  const year = Number(parts[0])
  const month = Number(parts[1]) - 1
  const day = Number(parts[2])
  return Date.UTC(year, month, day) / 86400000
}

function daysBetween(fromText, toText) {
  return Math.round(toDayNumber(toText) - toDayNumber(fromText))
}

export default daysBetween