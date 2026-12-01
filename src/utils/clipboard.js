// Copies text to the clipboard. Returns true if it worked, false if the browser refused.
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text) // modern way (needs https or localhost)
    return true
  } catch {
    try {
      // Older fallback: put the text in a hidden box, select it, and run the "copy" command.
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      document.body.removeChild(ta)
      return ok
    } catch {
      return false
    }
  }
}
