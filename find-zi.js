const input=document.querySelector('input[type=search]')
const sections=[...document.querySelectorAll('section')]
const normalize=s=>s.normalize('NFD').replace(/\p{M}/gu,'').trim().toLowerCase()
function filter(){
  const query=normalize(input.value)
  for(const section of sections){
    for(const tile of section.querySelectorAll('[data-match]')){
      tile.hidden=!normalize(tile.dataset.match).includes(query)
    }
    section.hidden=!section.querySelector('[data-match]:not([hidden])')
  }
  document.querySelector('[role=status]').hidden=sections.some(s=>!s.hidden)
}
input.hidden=false
input.addEventListener('input',filter)
filter()
