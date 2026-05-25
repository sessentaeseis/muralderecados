const inputRecado = document.getElementById('inputRecado')
const botaoAdicionar = document.getElementById('botaoAdicionar')
const mural = document.getElementById('mural')
const mensagemErro = document.getElementById('mensagemErro')

function adicionarRecado() {

  const texto = inputRecado.value.trim()

  if (texto === '') {

    mensagemErro.textContent = 'Digite um recado válido.'

    return
  }

  mensagemErro.textContent = ''

  const recado = document.createElement('div')

  recado.classList.add('recado')

  recado.textContent = texto

  recado.addEventListener('click', function() {

    recado.classList.toggle('ativo')

  })

  recado.addEventListener('dblclick', function() {

    mural.removeChild(recado)

  })

  mural.appendChild(recado)

  inputRecado.value = ''

  inputRecado.focus()
}

botaoAdicionar.addEventListener('click', adicionarRecado)

inputRecado.addEventListener('keypress', function(event) {

  if (event.key === 'Enter') {

    adicionarRecado()

  }

})