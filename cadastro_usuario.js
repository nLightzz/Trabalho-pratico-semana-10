// =================================
// .Lua Team - Cadastro de Usuário
// =================================


const API = "http://localhost:3000";



const formulario =
document.getElementById(
    "cadastroForm"
);



formulario.addEventListener(
"submit",
async function(event){


event.preventDefault();





const nome =
document.getElementById(
"nome"
).value;



const login =
document.getElementById(
"login"
).value;



const email =
document.getElementById(
"email"
).value;



const senha =
document.getElementById(
"senha"
).value;



const admin =
document.getElementById(
"admin"
).value === "true";





const mensagem =
document.getElementById(
"mensagem"
);





try{



// verifica se login já existe


const consulta =
await fetch(
`${API}/usuarios`
);



const usuarios =
await consulta.json();



const existe =
usuarios.find(
u =>
u.login === login
);



if(existe){


mensagem.innerHTML = `


<div class="alert alert-danger">

Esse login já existe!

</div>


`;


return;

}




// cria novo usuário


const novoUsuario = {


nome,

login,

email,

senha,

admin

};





await fetch(
`${API}/usuarios`,
{


method:"POST",


headers:{


"Content-Type":
"application/json"


},


body:
JSON.stringify(
novoUsuario
)


});







mensagem.innerHTML = `


<div class="alert alert-success">

Usuário criado com sucesso!

</div>


`;





formulario.reset();





setTimeout(()=>{


window.location.href =
"login.html";



},1500);






}

catch(error){


console.log(error);



mensagem.innerHTML = `


<div class="alert alert-danger">

Erro ao cadastrar usuário

</div>


`;



}



});