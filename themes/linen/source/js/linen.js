const search = document.querySelector('dialog')
const openSearch = document.querySelector('.search-open')
const input = search.querySelector('input')
const results = search.querySelectorAll('a')

openSearch.hidden = false
openSearch.onclick = () => search.showModal()
search.onclick = event => {
  if (event.target === search) search.close()
}
input.oninput = () => {
  const query = input.value.trim().toLowerCase()
  let matches = 0
  for (const link of results) {
    link.hidden = !link.textContent.toLowerCase().includes(query)
    if (!link.hidden) matches++
  }
  search.querySelector('p').hidden = matches > 0
  search.querySelector('.results').scrollTop = 0
}

const views = document.querySelector('.views')
if (views) {
  const setView = mode => {
    document.querySelector('.post-list').classList.toggle('compact', mode === 'compact')
    for (const button of views.children) {
      button.setAttribute('aria-pressed', button.value === mode)
    }
  }
  views.hidden = false
  views.onclick = event => {
    const button = event.target.closest('button')
    if (!button) return
    setView(button.value)
    try { localStorage.setItem('linen-view', button.value) } catch {}
  }
  try { setView(localStorage.getItem('linen-view') || 'full') } catch {}
}

input.onkeydown = event => {
  if (event.key === 'Escape') {
    event.preventDefault()
    search.close()
  } else if (event.key === 'Enter') {
    event.preventDefault()
    search.querySelector('a:not([hidden])')?.click()
  }
}
