// =================================
// .Lua Team - CRUD Jogadores
// =================================


const API = "http://localhost:3000";



const formulario =
document.getElementById(
    "playerForm"
);





// Carrega jogadores ao abrir página

document.addEventListener(
"DOMContentLoaded",
()=>{

    carregarPlayers();

});





// =================================
// CADASTRAR JOGADOR
// =================================


formulario.addEventListener(
"submit",
async function(event){


event.preventDefault();





const jogador = {


nome:
document.getElementById("nome").value,


cargo:
document.getElementById("cargo").value,


idade:
Number(
document.getElementById("idade").value
),


pais:
document.getElementById("pais").value,


imagem:
document.getElementById("imagem").value,


descricao:
document.getElementById("descricao").value,


kills:
Number(
document.getElementById("kills").value
),


vitorias:
Number(
document.getElementById("vitorias").value
),


horasRust:
Number(
document.getElementById("horasRust").value
),


destaque:
document.getElementById("destaque").value === "true"


};





await fetch(
`${API}/players`,
{


method:"POST",


headers:{


"Content-Type":
"application/json"


},


body:
JSON.stringify(jogador)


});






mostrarMensagem(
"Jogador cadastrado!"
);



formulario.reset();



carregarPlayers();



});






// =================================
// LISTAR JOGADORES
// =================================


async function carregarPlayers(){


const resposta =
await fetch(
`${API}/players`
);



const players =
await resposta.json();





const lista =
document.getElementById(
"listaPlayers"
);



if(!lista)
return;





lista.innerHTML="";





players.forEach(player=>{


lista.innerHTML += `


<div class="col-md-6 mb-3">


<div class="card player-card">


<img
src="${player.imagem}"
class="card-img-top">



<div class="card-body">



<h4>
${player.nome}
</h4>



<p>
${player.cargo}
</p>



<p>
Kills: ${player.kills}
</p>




<button
onclick="editarPlayer(${player.id})"
class="btn btn-warning">

Editar

</button>





<button
onclick="deletarPlayer(${player.id})"
class="btn btn-danger">

Excluir

</button>



</div>



</div>


</div>


`;



});



}









// =================================
// DELETAR
// =================================


async function deletarPlayer(id){


if(
!confirm(
"Excluir jogador?"
)
)
return;





await fetch(
`${API}/players/${id}`,
{


method:"DELETE"


});





carregarPlayers();



}









// =================================
// EDITAR
// =================================


async function editarPlayer(id){



const resposta =
await fetch(
`${API}/players/${id}`
);



const player =
await resposta.json();





document.getElementById("nome").value =
player.nome;


document.getElementById("cargo").value =
player.cargo;


document.getElementById("idade").value =
player.idade;


document.getElementById("pais").value =
player.pais;


document.getElementById("imagem").value =
player.imagem;


document.getElementById("descricao").value =
player.descricao;


document.getElementById("kills").value =
player.kills;


document.getElementById("vitorias").value =
player.vitorias;


document.getElementById("horasRust").value =
player.horasRust;


document.getElementById("destaque").value =
player.destaque;





// muda botão

formulario.dataset.editando =
id;



const botao =
formulario.querySelector(
"button"
);


botao.innerText =
"Atualizar jogador";



}









// intercepta atualização


const antigoSubmit =
formulario.onsubmit;






formulario.addEventListener(
"submit",
async function(){




const id =
formulario.dataset.editando;



if(!id)
return;





event.preventDefault();





const jogador = {


nome:
document.getElementById("nome").value,


cargo:
document.getElementById("cargo").value,


idade:
Number(
document.getElementById("idade").value
),


pais:
document.getElementById("pais").value,


imagem:
document.getElementById("imagem").value,


descricao:
document.getElementById("descricao").value,


kills:
Number(
document.getElementById("kills").value
),


vitorias:
Number(
document.getElementById("vitorias").value
),


horasRust:
Number(
document.getElementById("horasRust").value
),


destaque:
document.getElementById("destaque").value==="true"


};







await fetch(
`${API}/players/${id}`,
{


method:"PUT",


headers:{


"Content-Type":
"application/json"


},


body:
JSON.stringify(jogador)


});






delete formulario.dataset.editando;



formulario.reset();



mostrarMensagem(
"Jogador atualizado!"
);



carregarPlayers();



});








function mostrarMensagem(texto){


const msg =
document.getElementById(
"mensagem"
);



msg.innerHTML = `


<div class="alert alert-success">

${texto}

</div>


`;



}