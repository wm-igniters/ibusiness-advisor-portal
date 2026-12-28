const listeners = new Set()

/** @returns {() => void} unsubscribe */
export function onSessionExpired(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function notifySessionExpired() {
  listeners.forEach((listener) => listener())
}
