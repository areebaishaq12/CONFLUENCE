import { useState, useEffect } from 'react'

// useLocalStorage works EXACTLY like useState, with one extra power:
// it remembers the value in the browser (localStorage), so it is still there after a refresh.
//
//   const [name, setName] = useLocalStorage('my-key', 'default value')
//
// A function whose name starts with "use" and that uses other hooks inside is called a "custom hook".

function useLocalStorage(key, startValue) {
  // useState(() => ...) : the function runs only ONE time, when the page first opens.
  // It looks into the browser's memory. If something is saved there, we use it; otherwise we use startValue.
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      if (saved !== null) {
        return JSON.parse(saved) // the browser stores only TEXT, so we turn the text back into a list/object
      }
    } catch {
      // the saved text was broken or the browser blocks storage: just use the start value
    }
    return startValue
  })

  // Every time the value changes, save it again.
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value)) // list/object -> text
    } catch {
      // storage not available: the app still works, it just cannot remember
    }
  }, [key, value])

  return [value, setValue]
}

export default useLocalStorage