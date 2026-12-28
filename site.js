const header = document.querySelector('header')
const menu = document.querySelector('.menu')
const links = Array.from(document.querySelectorAll('nav a'))
const sections = links.map(link => document.querySelector(link.hash))
const start = document.querySelector('dialog')

function setMenu(open) {
  header.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
}

menu.addEventListener('click', () => setMenu(!header.classList.contains('open')))
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) setMenu(false)
})
matchMedia('(max-width: 760px)').addEventListener('change', () => setMenu(false))

function updateHeader() {
  header.classList.toggle('scrolled', scrollY > 16)
  const threshold = header.offsetHeight + 40
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 1
  const active = atEnd ? sections.at(-1) : sections.filter(section => section.getBoundingClientRect().top <= threshold).pop()
  links.forEach((link, index) => {
    if (sections[index] === active) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll', updateHeader, { passive: true })
window.addEventListener('resize', updateHeader)
updateHeader()

const choices = document.querySelectorAll('.choices button')
for (const choice of choices) {
  choice.addEventListener('click', () => {
    for (const button of choices) {
      const selected = button === choice
      button.setAttribute('aria-pressed', String(selected))
      document.getElementById(button.getAttribute('aria-controls')).hidden = !selected
    }
  })
}

for (const button of document.querySelectorAll('[data-start]')) {
  button.addEventListener('click', () => start.showModal())
}
start.addEventListener('click', event => {
  if (event.target !== start) return
  const { left, right, top, bottom } = start.getBoundingClientRect()
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) start.close()
})
