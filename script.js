function enviarFormulario(){
    console.log("Arrasou Diva")

    // capturar bla bla bla 
    let contaCliente = new Object();

    contaCliente.nome = document.getElementById("nome").value;
    contaCliente.nascimento = document.getElementById("nascimento").value;
    contaCliente.rg = document.getElementById("rg").value;
    contaCliente.cpf = document.getElementById("cpf").value;
    contaCliente.nacionalidade = document.getElementById("nacionalidade").value;
    contaCliente.natura = document.getElementById("natura").value;
    contaCliente.altura = document.getElementById("altura").value;
    contaCliente.peso = document.getElementById("peso").value;
    contaCliente.cabelo = document.getElementById("cabelo").value;
    contaCliente.comprimento = document.getElementById("comprimento").value;
   
    // convertr la la la 
    let meuJson = JSON.stringify(contaCliente)
    console.log(meuJson)

    // mostrar nan nan nan
    console.log(contaCliente.valueOf())
}