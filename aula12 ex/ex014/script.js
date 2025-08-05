function caregar(){
var msg = window.document.getElementById('msg')
var img = window.document.getElementById('imagem')
var data = new Date()
var hora = 15
msg.innerHTML = 'agora são $(hora) horas.'
if (hora >= 0 && hora < 12){ 
    //bom dia 
    img.src = '1000078713.png'
    document.body.style.background = 'blue'
} else if (hora >= 12 && hora < 18){
    //boa tarde
    img.src = '1000078711.png'
    document.body.style.background = 'orange'
} else {
    //boa noite
    img.src = '1000078712.png'
    document.body.style.background = 'puperple'
}
}