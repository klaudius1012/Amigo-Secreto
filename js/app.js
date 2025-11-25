let listaDeAmigos = [];
let lista = document.getElementById('lista-amigos');

let sorteio = document.getElementById('lista-sorteio');

//função que adiciona os amigos quando apertar no botão Adicionar
function adicionar(){
let nomeAmigo = document.getElementById('nome-amigo').value; //reserva o nome digitado no campo na variavel
if (nomeAmigo == ''){
    alert('Informe o nome do amigo');
    return;
} 

if (listaDeAmigos.includes(nomeAmigo)){
    alert('O nome desta pessoa já está inclusa.')
    return;
}


listaDeAmigos.push(nomeAmigo); // a lista vai inserir o nome do amigo
//  abaixo foi usado uma variavel intermediario para ler e adicionar os nomes na lista geral
lista.innerHTML = listaDeAmigos;
console.log(listaDeAmigos);

document.getElementById('nome-amigo').value = ''; // depois de digitar o nome, o campo é limpado
} // encerra função ADICIONAR



function sortear(){   //o que executar ao clicar no botão sortear
    if(listaDeAmigos.length < 4){
alert('digite pelo menos 4 amigos');
return;
}
   embaralha(listaDeAmigos);
 sorteio;
    
    for (let i = 0; i < listaDeAmigos.length; i ++){
        if (i == listaDeAmigos.length -1){
  sorteio.innerHTML = sorteio.innerHTML + listaDeAmigos[i] + '-->' + listaDeAmigos[0] + '<br>';
} else {

   sorteio.innerHTML = sorteio.innerHTML + listaDeAmigos[i] + '-->' + listaDeAmigos[i + 1] + '<br>';
}    
}
}

// embaralha osnumeros
function embaralha(listaDeAmigos) {

    for (let indice = listaDeAmigos.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // atribuição via destructuring
        [listaDeAmigos[indice - 1], listaDeAmigos[indiceAleatorio]] = 
            [listaDeAmigos[indiceAleatorio], listaDeAmigos[indice - 1]];
    }
}


function reiniciar(){
listaDeAmigos = [];
lista.innerHTML = '';
sorteio.innerHTML = '';
console.log(listaDeAmigos);

}

// esta função acumula lista de amigos
function listarAmigos(tag, texto){
    let campo = document.querySelector (tag);
    campo.innerHTML = texto;
}
