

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

        const deleteButton = document.createElement("button");

            deleteButton.textContent = "Excluir";
            deleteButton.classList.add("delete-button"); 
            deleteButton.addEventListener("click", function() {

        const confirmation = confirm("Deseja excluir esta tarefa?");

                if (confirmation === true) {
                task.remove();
}

});
        const editButton = document.createElement("button");

                editButton.textContent = "Editar";
                editButton.classList.add("edit-button");

                editButton.addEventListener("click", function() {

        const newTitle = prompt(
            "Digite o novo título:",
             tasktitle.textContent
    );

        const newcontent = prompt(
            "Digite a nova descrição:",
             taskdescription.textContent
    );

    if (!newTitle || newTitle.trim().length < 3) {
        alert("Título inválido!");
        return;
    }

    

    tasktitle.textContent = newTitle;
    taskdescription.textContent = newcontent;
});
        
        task.appendChild(tasktitle);
        task.appendChild(taskdescription);
        task.appendChild(taskPriority);
        task.appendChild(deleteButton);
        task.appendChild(editButton);
        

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