// =================================
// .Lua Team - Sistema de Favoritos
// =================================


const API = "http://localhost:3000";



let usuario = null;



// inicia

document.addEventListener(
"DOMContentLoaded",
()=>{


usuario =
JSON.parse(
localStorage.getItem("usuario")
);



if(!usuario){


alert(
"Faça login para ver favoritos"
);


window.location.href =
"login.html";


return;


}



carregarFavoritos();



});







// =================================
// CARREGAR FAVORITOS
// =================================


async function carregarFavoritos(){



const resposta =
await fetch(
`${API}/favoritos`
);



const favoritos =
await resposta.json();





const meusFavoritos =
favoritos.filter(
f =>
f.userId === usuario.id
);





const container =
document.getElementById(
"favoritosContainer"
);




container.innerHTML = "";





if(
meusFavoritos.length === 0
){


container.innerHTML = `


<div class="alert alert-info text-center">

Você ainda não possui jogadores favoritos.

</div>


`;


return;


}







for(
const fav of meusFavoritos
){



const playerResp =
await fetch(
`${API}/players/${fav.playerId}`
);



const player =
await playerResp.json();





container.innerHTML += `


<div class="col-md-4 mb-4">


<div class="card player-card">



<img
src="${player.imagem}">



<div class="card-body">



<h3 class="card-title">

${player.nome}

</h3>



<p>

${player.cargo}

</p>




<p>

Kills:
${player.kills}

</p>




<button
onclick="removerFavorito(${fav.id})"
class="btn btn-danger w-100">


Remover favorito


</button>



</div>



</div>


</div>


`;




}



}









// =================================
// ADICIONAR FAVORITO
// =================================


async function adicionarFavorito(playerId){



const dados = {


userId:
usuario.id,


playerId:
playerId


};






await fetch(
`${API}/favoritos`,
{


method:"POST",


headers:{


"Content-Type":
"application/json"


},


body:
JSON.stringify(dados)


});





alert(
"Jogador adicionado aos favoritos!"
);


}










// =================================
// REMOVER FAVORITO
// =================================


async function removerFavorito(id){



await fetch(
`${API}/favoritos/${id}`,
{


method:"DELETE"


});





carregarFavoritos();



}