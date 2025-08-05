function contar() {
    let ini = document.getElementById('txti')
    let fim = document.getElementById('txtf')
    let passo = document.getElementById('txtp')
    let res = document.getElementById('res')

    if (ini.ariaValueMax.length == 0 || passo.ariaValueMax.length == 0){
        window.alert('[ERRO] faltam dados!')
        res.innerHTML = 'impossível contar!'
    } else {
        res.innerHTML = 'contando: <br>'
        let i = number(ini.value)
        let f = number(fim.value)
        let p = number(passo.value)
        if (p <= 0) {
            window.alert('passo inválido!')
            p = 1
        }
        if (i < f ){
           for(left c = i; c <= f; c+= p) {
            res.innerHTML += '${c} \u{1F449}' 
           }
           res.innerHTML += '\u{1F3C1}'
        }else {  
          for(let c = 1; c >= f; c -= p) {
            res.innerHTML += '${c} \u{1F449'
          }
        } 
        res.innerHTML += '\u{1F3C1}'
    }
}