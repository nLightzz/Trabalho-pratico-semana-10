const API = "http://localhost:3000";

async function carregarDestaques() {

    const resposta = await fetch(`${API}/destaques`);

    const destaques = await resposta.json();

    const carousel = document.getElementById("carousel-content");

    destaques.forEach((item, index) => {

        carousel.innerHTML += `
        <div class="carousel-item ${index === 0 ? "active" : ""}">
            <img src="${item.foto}" class="d-block w-100">

            <div class="carousel-caption">

                <h3>${item.nome}</h3>
                <p>${item.descricao}</p>

            </div>
        </div>
        `;
    });
}

async function carregarJogadores() {

    const resposta = await fetch(`${API}/jogadores`);

    const jogadores = await resposta.json();

    const container = document.getElementById("cards-container");

    jogadores.forEach(jogador => {

        container.innerHTML += `

        <div class="col-md-3 mb-4">

            <div class="card">

                <img src="${jogador.foto}" class="card-img-top">

                <div class="card-body">

                    <h5>${jogador.nome}</h5>

                    <p>${jogador.cargo}</p>

                    <a href="player.html?id=${jogador.id}"
                       class="btn btn-success">

                        Ver Perfil

                    </a>

                </div>

            </div>

        </div>

        `;
    });
}

carregarDestaques();
carregarJogadores();