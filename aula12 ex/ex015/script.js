function verificar(){
    var data = new date()
    var ano = data.getfullyear()
    var fano = document.getElementById('txtano') 
    var res = document.querySelector('div#res')
    if (fano.ariaValueMax.length == 0 || fano.value > ano){
        window.alert('[ERRO] verifique os dados e tente novamente!')
    } else {
        var fsex = document.getElementsByName('radsex')
        var idade = ano - Number(fano.value)
        var genero = ''
        if (fsex[0].checked) {
           genero = 'homem'   
        } else if (fsex[1].cheked){
            genero = 'mulher'
        }
        res.innerHTML = 'detectamos' ${idade} 'com' ${genero} 'anos.'
    }    
}
   