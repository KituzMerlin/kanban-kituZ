

const addtaskbutton = document.getElementById("add-task")
const todoColumn = document.getElementById("todo");
const doingColumn = document.getElementById("doing");
const doneColumn = document.getElementById("done");

addtaskbutton.addEventListener("click", function() {

        const title = prompt("digite o nome da materia");
        const description = prompt("digite a descrição da materia");
        const priority = prompt("Qual a prioridade?\n1 - Baixa\n2 - Média\n3 - Alta");
        const column = prompt("Qual coluna?\n1 - Matérias\n2 - Em andamento\n3 - Concluído");
        

        let priorityName;

if (priority === "1") {
    priorityName = "Baixa";
} else if (priority === "2") {
    priorityName = "Média";
} else if (priority === "3") {
    priorityName = "Alta";
} else {
    alert("Prioridade inválida!");
    return;
}

        if (!title || title.trim().length < 3) {
        alert("A matéria deve ter pelo menos 3 caracteres!");
        return;
}

        const task = document.createElement("div");
        task.classList.add("task");

        const tasktitle = document.createElement("h3");
        tasktitle.textContent = title;

        const taskdescription = document.createElement("p");
        taskdescription.textContent = description;



        const taskPriority = document.createElement("p");
        taskPriority.textContent = "Prioridade: " + priorityName;
        

            if (priority === "1") {
            taskPriority.classList.add("priority-low");
            } 
            else if (priority === "2") {
            taskPriority.classList.add("priority-medium");
            }
            else if (priority === "3") {
            taskPriority.classList.add("priority-high");
            }
        
        task.appendChild(tasktitle);
        task.appendChild(taskdescription);
        task.appendChild(taskPriority);

if (column === "1") {
todoColumn.appendChild(task);
} else if (column === "2") {
doingColumn.appendChild(task);
} else if (column === "3") {
doneColumn.appendChild(task);
} else {
    alert("Coluna inválida!");
    return;
}
alert("tarefa adicionada!")


});