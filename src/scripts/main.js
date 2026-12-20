import '../styles/main.css'

const header = document.querySelector('.masthead')
const menu = header?.querySelector('.mobile-navigation')
const sectionLinks = header?.querySelectorAll(
  '.desktop-nav a, .mobile-menu > nav a',
)

function markCurrentSection() {
  if (!sectionLinks) return

  const currentSection = location.hash || '#home'

  for (const link of sectionLinks) {
    if (link.hash === currentSection) {
      link.setAttribute('aria-current', 'location')
    } else {
      link.removeAttribute('aria-current')
    }
  }
}

function closeMobileMenu() {
  if (menu) menu.open = false
}

markCurrentSection()
window.addEventListener('hashchange', markCurrentSection)

header?.addEventListener('click', (event) => {
  if (event.target.closest('a[href^="#"]')) closeMobileMenu()
})

header?.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !menu?.open) return

  closeMobileMenu()
  menu.querySelector('summary')?.focus()
})
