// =================================
// .Lua Team - Detalhes do Jogador
// =================================


const API =
"http://localhost:3000";





document.addEventListener(
"DOMContentLoaded",
()=>{


carregarDetalhes();


});







async function carregarDetalhes(){



const parametros =
new URLSearchParams(
window.location.search
);



const id =
parametros.get("id");





const resposta =
await fetch(
`${API}/players/${id}`
);





const player =
await resposta.json();





const container =
document.getElementById(
"playerDetails"
);





container.innerHTML = `



<div class="row align-items-center">



<div class="col-md-5">



<img

src="${player.imagem}"

class="img-fluid">


</div>





<div class="col-md-7">



<h1 class="text-success">

${player.nome}

</h1>





<h4>

${player.cargo}

</h4>





<p>

${player.descricao}

</p>





<hr>





<div class="row text-center">



<div class="col">

<h3>

${player.kills}

</h3>

<p>

Kills

</p>

</div>





<div class="col">

<h3>

${player.vitorias}

</h3>

<p>

Vitórias

</p>

</div>






<div class="col">

<h3>

${player.horasRust}

</h3>

<p>

Horas Rust

</p>

</div>




</div>





<br>





<button

onclick="adicionarFavorito(${player.id})"

class="btn btn-success w-100">


⭐ Adicionar aos favoritos


</button>





</div>




</div>



`;




}









async function adicionarFavorito(playerId){



const usuario =
JSON.parse(
localStorage.getItem("usuario")
);





if(!usuario){


alert(
"Faça login primeiro"
);


return;


}







await fetch(
`${API}/favoritos`,
{


method:"POST",


headers:{


"Content-Type":
"application/json"


},


body:
JSON.stringify({

userId:
usuario.id,

playerId

})


});





alert(
"Adicionado aos favoritos!"
);


}