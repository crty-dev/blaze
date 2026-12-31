const INTRO_KEY = "blaze:intro-seen:v1"

export function shouldPlayIntro() {
  try { return localStorage.getItem(INTRO_KEY) !== "1" }
  catch {
    try { return sessionStorage.getItem(INTRO_KEY) !== "1" }
    catch { return false }
  }
}

export function rememberIntro() {
  try { localStorage.setItem(INTRO_KEY, "1") }
  catch { try { sessionStorage.setItem(INTRO_KEY, "1") } catch { /* Storage unavailable. */ } }
}
