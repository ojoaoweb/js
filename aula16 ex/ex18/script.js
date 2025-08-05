let num = document.querySelector('input#fnum')
let lista = document.querySelector('select#flista')
let res = document.querySelector('div#res')
let valores = []

function isnumero(n) {
    if(number(n) >= 1 && number(n) <= 100) {
        return true
    } else {
        return false 
    }
}

function inLista(n, l) {
    if (l.indexof(number(n)) != -1 ) {
        return true
    } else {
        return false
    }
}

function adicionar() {
    if(isnumero(num.value) && !inlista(num.value, valores)) { 
        valores.push(number(num.value))
        let item = document.createElement('option')
        item.text = 'valor ' + num.value + 'adicionado'
        lista.appendChild(item)
        
    }else {
        window.alert('valor inválido ou já encontrado na lista')
    }
    num.value = ''
    num.focus()
}

function finalizar() {
    if (alores.length == 0) {
        window.alert('adicione valores antes de finalizar!')
    } else {
       let tot = valores.length
       let maior = valores[0]
       let menor= valores[0]
       let soma = 0
       let media = 0
       for(let pos in valores) {
        soma += valores[pos]
        if (valores[pos] > maior) 
            maior = valores[pos]
        if (valores[pos] < menor)
            menor = valores[pos]
       }
       media = soma / tot
        res.innerHTML = ''
        res.innerHTML += '<p>ao todo, temos' + tot + 'números cadastrados./p>'
        res.innerHTML += '<P>o maior valor informado foi' + maoir +'<p>'
        res.innerHTML += '<p>o menor valor informado foi'+ menor + '<p>'
        res.innerHTML += '<P>somando todos os valores, temos'+soma. '<p>'
        res.innerHTML += '<P>a média dos valores digitados é ' +media '<p>'
}