// Theme: light / dark / auto (auto = system). Stored per device.
export type Theme = 'light' | 'dark' | 'auto'
const KEY = 'attendance-theme'

export function getTheme(): Theme {
  const t = localStorage.getItem(KEY)
  return t === 'light' || t === 'dark' || t === 'auto' ? t : 'auto'
}
export function setTheme(t: Theme) {
  localStorage.setItem(KEY, t)
  applyTheme()
}
export function applyTheme() {
  const t = getTheme()
  const dark = t === 'dark' || (t === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.classList.toggle('dark', dark)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0b1424' : '#0f2247')
}
export function watchSystemTheme() {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (getTheme() === 'auto') applyTheme()
  })
}
