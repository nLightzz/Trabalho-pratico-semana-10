// ===============================
// .Lua Team - App Principal
// ===============================


const API = "http://localhost:3000";

let players = [];



// ===============================
// INICIAR SISTEMA
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    carregarPlayers();

    verificarLogin();

});



// ===============================
// BUSCAR JOGADORES
// ===============================

async function carregarPlayers(){

    try {

        const resposta = await fetch(
            `${API}/players`
        );


        players = await resposta.json();


        mostrarPlayers(players);

        montarCarrossel(players);

        criarGrafico(players);



    } catch(error){

        console.log(
            "Erro ao carregar jogadores:",
            error
        );

    }

}



// ===============================
// MOSTRAR CARDS
// ===============================

function mostrarPlayers(lista){


    const container =
    document.getElementById(
        "playersContainer"
    );


    if(!container) return;


    container.innerHTML = "";



    lista.forEach(player => {


        container.innerHTML += `

        <div class="col-md-4 mb-4">


            <div class="card player-card">


                <img src="${player.imagem}">


                <div class="card-body">


                    <h3 class="card-title">
                        ${player.nome}
                    </h3>


                    <p>
                    <strong>Cargo:</strong>
                    ${player.cargo}
                    </p>


                    <p>
                    ${player.descricao}
                    </p>


                    <hr>


                    <p>
                    🔫 Kills:
                    ${player.kills}
                    </p>


                    <p>
                    🏆 Vitórias:
                    ${player.vitorias}
                    </p>


                    <a
                    href="detalhes.html?id=${player.id}"
                    class="btn btn-success w-100">

                    Ver detalhes

                    </a>


                </div>


            </div>


        </div>

        `;


    });


}



// ===============================
// PESQUISA
// ===============================


const campo =
document.getElementById(
    "campoPesquisa"
);



if(campo){


campo.addEventListener(
"keyup",
()=>{


    const texto =
    campo.value.toLowerCase();



    const filtrados =
    players.filter(p =>


        p.nome
        .toLowerCase()
        .includes(texto)


    );


    mostrarPlayers(
        filtrados
    );


});


}





// ===============================
// CARROSSEL
// ===============================


function montarCarrossel(lista){


const carousel =
document.getElementById(
"carouselContainer"
);


if(!carousel) return;



const destaques =
lista.filter(
p => p.destaque
);



carousel.innerHTML="";



destaques.forEach(
(player,index)=>{


carousel.innerHTML += `


<div class="carousel-item 
${index===0 ? "active":""}">


<img
src="${player.imagem}"
class="d-block w-100">


<div class="carousel-caption">


<h3>
${player.nome}
</h3>


<p>
${player.cargo}
</p>


</div>


</div>


`;



});



}





// ===============================
// GRÁFICO
// ===============================


function criarGrafico(lista){


const canvas =
document.getElementById(
"graficoPlayers"
);



if(!canvas) return;



new Chart(
canvas,
{


type:"bar",


data:{


labels:
lista.map(
p=>p.nome
),


datasets:[{

label:
"Kills",


data:
lista.map(
p=>p.kills
)


}]


},


options:{


responsive:true,


plugins:{


legend:{
display:true
}


}


}



});



}





// ===============================
// LOGIN
// ===============================


function verificarLogin(){


const usuario =
localStorage.getItem(
"usuario"
);



if(usuario){


const menuLogin =
document.getElementById(
"menuLogin"
);


const menuLogout =
document.getElementById(
"menuLogout"
);



if(menuLogin)
menuLogin.classList.add(
"d-none"
);



if(menuLogout)
menuLogout.classList.remove(
"d-none"
);



const user =
JSON.parse(usuario);



if(
user.admin
){

const cadastro =
document.getElementById(
"menuCadastro"
);


if(cadastro)
cadastro.classList.remove(
"d-none"
);


}



const favoritos =
document.getElementById(
"menuFavoritos"
);


if(favoritos)
favoritos.classList.remove(
"d-none"
);



}


}





// ===============================
// LOGOUT
// ===============================


function logout(){


localStorage.removeItem(
"usuario"
);


location.href =
"login.html";

// ===============================
// ADICIONAR FAVORITO PELO CARD
// ===============================


async function adicionarFavorito(playerId){


const usuario =
JSON.parse(
localStorage.getItem("usuario")
);



if(!usuario){


alert(
"Faça login para adicionar favoritos"
);


window.location.href =
"login.html";


return;


}



const resposta =
await fetch(
`${API}/favoritos`
);



const favoritos =
await resposta.json();





const jaExiste =
favoritos.find(
f =>
f.userId === usuario.id
&&
f.playerId === playerId
);




if(jaExiste){


alert(
"Esse jogador já está nos favoritos!"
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
"⭐ Jogador favoritado!"
);



}
}