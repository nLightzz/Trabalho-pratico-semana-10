// =================================
// .Lua Team - Sistema de Login
// =================================


const API = "http://localhost:3000";



const formulario =
document.getElementById(
    "loginForm"
);



formulario.addEventListener(
"submit",
async function(event){


    event.preventDefault();



    const login =
    document.getElementById(
        "login"
    ).value;



    const senha =
    document.getElementById(
        "senha"
    ).value;



    const mensagem =
    document.getElementById(
        "mensagem"
    );



    try{


        const resposta =
        await fetch(
        `${API}/usuarios`
        );


        const usuarios =
        await resposta.json();



        const usuario =
        usuarios.find(
        u =>

        u.login === login
        &&
        u.senha === senha

        );



        if(usuario){


            // salva sessão

            localStorage.setItem(
                "usuario",
                JSON.stringify(usuario)
            );



            mensagem.innerHTML = `

            <div class="alert alert-success">

            Login realizado!
            Redirecionando...

            </div>

            `;



            setTimeout(()=>{


                window.location.href =
                "index.html";


            },1000);



        }

        else{


            mensagem.innerHTML = `

            <div class="alert alert-danger">

            Login ou senha incorretos

            </div>

            `;


        }



    }

    catch(error){


        console.log(error);



        mensagem.innerHTML = `

        <div class="alert alert-danger">

        Erro ao conectar com servidor

        </div>

        `;


    }



});