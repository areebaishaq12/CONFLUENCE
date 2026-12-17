// Turns a number of minutes into text.
//   45   ->  "45 min"
//   90   ->  "1.5 h"
// It is written ONCE here and used by the Dashboard and the Progress page.

function formatMinutes(totalMinutes) {
  if (totalMinutes < 60) {
    return totalMinutes + ' min'
  }
  return (totalMinutes / 60).toFixed(1) + ' h'
}

export default formatMinutes