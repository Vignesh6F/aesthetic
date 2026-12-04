export function scrollToSection(id) {
  const target = document.getElementById(id)
  if (!target) return

  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
