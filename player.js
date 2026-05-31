const API = "http://localhost:3000";

const parametros = new URLSearchParams(window.location.search);

const id = parametros.get("id");

async function carregarPerfil() {

    const resposta = await fetch(`${API}/jogadores/${id}`);

    const jogador = await resposta.json();

    document.getElementById("perfil").innerHTML = `

        <div class="card">

            <img src="${jogador.foto}" class="card-img-top">

            <div class="card-body">

                <h2>${jogador.nome}</h2>

                <p><strong>Cargo:</strong> ${jogador.cargo}</p>

                <p><strong>Idade:</strong> ${jogador.idade}</p>

                <p><strong>Horas:</strong> ${jogador.horas}</p>

                <p>${jogador.descricao}</p>

            </div>

        </div>

    `;
}

carregarPerfil();