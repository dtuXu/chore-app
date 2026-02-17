const STORAGE_KEY = 'chore-app-state'

export function loadState() {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY)
    if (!serialized) return undefined
    return JSON.parse(serialized)
  } catch {
    return undefined
  }
}

export function saveState({ members, chores }) {
  try {
    const serialized = JSON.stringify({ members, chores })
    localStorage.setItem(STORAGE_KEY, serialized)
  } catch {
    // ignore write errors
  }
}
