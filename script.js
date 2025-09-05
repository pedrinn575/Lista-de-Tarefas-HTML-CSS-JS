const listatrab = document.getElementById("listaTrab");
const trabinput = document.getElementById("trabInput");

function addtask(){
    const trabText = trabinput.value.trim();
    if(trabText !== ""){
        const maxText = trabText.substring(0,25)
        const li = document.createElement("li");
        li.innerHTML = `
        <span>${maxText}</span>
        <input type="checkbox" class="checkInput" onClick="editCheck(this)">
        <button class="editButton" onClick="editTrab(this)">Editar</button>
        <button class="deletButton" onClick="deletTrab(this)">Deletar</button>


        `;
        listatrab.appendChild(li);
        trabinput.value = "";

    }


}
function editTrab(button){
    const li = button.parentElement;
    const span = li.querySelector("span");
    const novoText = prompt("Editar tarefa: ", span.textContent);
    if(novoText !== null && novoText.trim()!== ""){
        span.textContent = novoText.trim();
    }
}

function deletTrab(button){
    const li = button.parentElement;
    listatrab.removeChild(li);

}

function editCheck(checkbox) {
    const li = checkbox.parentElement;
    const span = li.querySelector("span");

    if (checkbox.checked) {
        span.style.textDecoration = "line-through";
        let concluido = li.querySelector(".status");
        if (!concluido) {
            concluido = document.createElement("span");
            concluido.classList.add("status");
            concluido.textContent = "✔ Concluído";
            li.appendChild(concluido);
        }
        concluido.style.display = "inline";
    } else {
        span.style.textDecoration = "none";
        // esconde o "Concluído"
        const concluido = li.querySelector(".status");
        if (concluido) {
            concluido.style.display = "none";
        }
    }
}


function filterCheck(){
    const filtro = document.getElementById("filtro").value;
    const tarefas = document.querySelectorAll("#listaTrab li");

    tarefas.forEach(li =>{
        const checkbox = li.querySelector(".checkInput");
        if(filtro === "todas"){
            li.style.display = "flex";
        }else if(filtro === "concluidas" && checkbox.checked){
            li.style.display = "flex";
        }else if(filtro === "pendentes" && !checkbox.checked){
            li.style.display = "flex";
        }else{
            li.style.display = "none";
        }
    }
)};
