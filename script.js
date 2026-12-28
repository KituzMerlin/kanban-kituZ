
const addtaskbutton = document.getElementById("add-task");
const todoColumn = document.getElementById("todo");
const doingColumn = document.getElementById("doing");
const doneColumn = document.getElementById("done");

function getColumn(column) {

    if (column === "1") {
        return todoColumn;

    } else if (column === "2") {
        return doingColumn;

    } else if (column === "3") {
        return doneColumn;
    }

    return null;
}

function getPriorityName(priority) {
    if (priority === "1") {
        return "Baixa";
    } else if (priority === "2") {
        return "Média";
    } else if (priority === "3") {
        return "Alta";
    } else {
        return null;
    }
}

addtaskbutton.addEventListener("click", function() {

    const title = prompt("Digite o nome da matéria");
    const description = prompt("Digite a descrição da matéria");
    const priority = prompt("Qual a prioridade?\n1 - Baixa\n2 - Média\n3 - Alta");
    const column = prompt("Qual coluna?\n1 - Matérias\n2 - Em andamento\n3 - Concluído");

    const priorityName = getPriorityName(priority);

    if (!priorityName) {
        alert("Prioridade inválida!");
        return;
    }

    if (!title || title.trim().length < 3) {
        alert("A matéria deve ter pelo menos 3 caracteres!");
        return;
    }

    if (!description || !description.trim()) {
        alert("Descrição inválida!");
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
    } else if (priority === "2") {
        taskPriority.classList.add("priority-medium");
    } else if (priority === "3") {
        taskPriority.classList.add("priority-high");
    }

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Excluir";
    deleteButton.classList.add("delete-button");

    deleteButton.addEventListener("click", function() {

        const confirmation = confirm("Deseja excluir esta tarefa?");

        if (confirmation) {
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

        if (!newcontent || !newcontent.trim()) {
            alert("Descrição inválida!");
            return;
        }

        tasktitle.textContent = newTitle;
        taskdescription.textContent = newcontent;

        alert("Tarefa atualizada com sucesso!");

    });

const moveSelect = document.createElement("select");
moveSelect.classList.add("move-select");

const optionTodo = document.createElement("option");
optionTodo.value = "1";
optionTodo.textContent = "Matérias";

const optionDoing = document.createElement("option");
optionDoing.value = "2";
optionDoing.textContent = "Em andamento";

const optionDone = document.createElement("option");
optionDone.value = "3";
optionDone.textContent = "Concluído";

moveSelect.appendChild(optionTodo);
moveSelect.appendChild(optionDoing);
moveSelect.appendChild(optionDone);

moveSelect.value = column;

moveSelect.addEventListener("change", function() {

    const selectedColumn = getColumn(moveSelect.value);

    if (selectedColumn) {
        selectedColumn.appendChild(task);
    }

});


    task.appendChild(tasktitle);
    task.appendChild(taskdescription);
    task.appendChild(taskPriority);
    task.appendChild(deleteButton);
    task.appendChild(editButton);
    task.appendChild(moveSelect);

const selectedColumn = getColumn(column);

if (!selectedColumn) {
    alert("Coluna inválida!");
    return;
}

selectedColumn.appendChild(task);

alert("Tarefa adicionada!");

});
