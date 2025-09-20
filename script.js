let button = document.querySelector('#select')
let hexbox = document.querySelector('#hex_box')
let screen = document.querySelector('#screen')

button.addEventListener('click', () => {
    let colors = document.querySelector('#clrs').value
    screen.style.backgroundColor = colors
    hexbox.textContent = colors.toUpperCase()
})
