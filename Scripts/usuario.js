const tarefa = document.querySelector("#tarefa")
const numero = document.querySelector("#numero")
const btn = document.querySelector("#btn")
const lista = document.querySelector("#lista")

btn.addEventListener("click", function () {
    if (tarefa.value == "") {
        alert("Digite um endereço valido!")

    } else {
        lista.innerHTML += ` <li style="list-style: none; width: 15%; display: grid; padding:10px; border:1px solid #000; border-radius:10px;">
                                <span>RUA: ${tarefa.value}</span>   
                                <span style="display:block;">Numero: ${numero.value} 
                                </span>      
                                <svg class="lixo" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">    <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6Z"/>  <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1ZM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118ZM2.5 3h11V2h-11v1Z"/>  </svg> 
                            </li>    `
    }
    tarefa.value = ""

    const fechar = document.querySelectorAll(".lixo");
    for (let i = 0; i < fechar.length; i++) {
        fechar[i].addEventListener("click", function () {
            fechar[i].parentElement.remove()
        })
    }

    lista.addEventListener("click", function (e) {
        e.target.parentElement.querySelector(".confirmar").style.color = "#00FF00";
        e.target.parentElement.querySelector("span").style.textDecoration = "line-through";
    })



})