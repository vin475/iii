let nome = document.getElementById('nome')
let endereco = document.getElementById('endereco')
let cep = document.getElementById('Cep').value
let cpf = document.getElementById('cpf')
let telefone = document.getElementById('telefone')
let cnpj = document.getElementById('cnpj')
let codigo = document.getElementById('codigo')


nome.addEventListener('input', function(){

})


endereco.addEventListener('input', function(){
    
})


Cep.addEventListener('input', function(){
    let v = document.getElementById('Cep').value
    if(v.length == 2)
    {
        document.getElementById('Cep').value = v.slice(0, 3) + "." + v.slice(3)
    } else if(v.length == 7)
    {
        document.getElementById('Cep').value = v.slice(0, 6) + "-" + v.slice(6)
    }
    
})


cpf.addEventListener('input', function(){
    let v = document.getElementById('cpf').value
    if(v.length == 3)
    {
        document.getElementById('cpf').value = v.slice(0, 4) + "." + v.slice(4)
    } else if(v.length == 8)
    {
        document.getElementById('cpf').value = v.slice(0, 7) + "." + v.slice(7)
    } else if(v.length == 11)
    {
        document.getElementById('cpf').value = v.slice(0, 12) + "-" + v.slice(12)
    }
})



telefone.addEventListener('input', function(){
    let v = document.getElementById('telefone').value
    if(v.length == 1)
    {
        document.getElementById('telefone').value =  "(" + v.slice(1)
    } else if(v.length == 3)
    {
        document.getElementById('telefone').value = v.slice(0, 3) + ") " + v.slice(3)
    } else if(v.length == 6)
    {
        document.getElementById('telefone').value = v.slice(0, 6) + " " + v.slice(6)
    }else if(v.length == 11)
    {
        document.getElementById('telefone').value = v.slice(0, 11) + "-" + v.slice(11)
    }else if(v.length == 11)
    {
        document.getElementById('telefone').value = v.slice(0, 11) + "-" + v.slice(11)
    }
})


cnpj.addEventListener('input', function(){
    let v = document.getElementById('cnpj').value
    if(v.length == 2)
    {
        document.getElementById('cnpj').value =   v.slice(0,2) + "." + v.slice(2)
    } else if(v.length == 7)
    {
        document.getElementById('cnpj').value = v.slice(0, 7) + "/" + v.slice(7)
    } else if(v.length == 12)
    {
        document.getElementById('cnpj').value = v.slice(0, 12) + "-" + v.slice(12)
    }
})


codigo.addEventListener('input', function(){
    let v = document.getElementById('codigo').value
    if(v.length == 2)
    {
        document.getElementById('codigo').value =   v.slice(0,2) + "-" + v.slice(2)
    } else if(v.length == 5)
    {
        document.getElementById('codigo').value = v.slice(0, 5) + "//" + v.slice(5)
    } else if(v.length == 10)
    {
        document.getElementById('codigo').value = v.slice(0, 10) + ".9" + v.slice(10)
    }
})