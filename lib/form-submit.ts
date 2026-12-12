export function createSubmissionGuard() {
  let active = false
  return {
    tryStart() {
      if (active) return false
      active = true
      return true
    },
    finish() {
      active = false
    },
  }
}

export function isSubmitDisabled(status: 'idle' | 'sending' | 'success' | 'error' | 'loading' | 'pending', token: string) {
  return status === 'sending' || status === 'loading' || !token
}
