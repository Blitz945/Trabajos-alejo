document.querySelector(".addtarea").addEventListener("click", addTask);

function addTask() {
    const input = document.querySelector(".nombre");
    const select = document.querySelector(".selectesta");
    const taskList = document.querySelector(".listt");

    const name = input.value.trim();
    const status = select.value;

    if (name === "") {
        alert("Escribe una tarea antes de agregar.");
        return;
    }

    const card = document.createElement("div");
    card.classList.add("task-card");

    if (status === "PENDIENTE") card.classList.add("pendiente");
    if (status === "EN PROCESO") card.classList.add("proceso");
    if (status === "FINALIZADA") card.classList.add("finalizada");

    card.textContent = name;

    taskList.appendChild(card);
    input.value = "";
}
