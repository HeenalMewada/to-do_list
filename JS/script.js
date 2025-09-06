let task_input = document.getElementById("task_input");
let error = document.getElementById("error")
let addTask = document.getElementById("addTask");
let taskBody = document.getElementById("tbody");
let taskCount = 0;
// taskBody.insertBefore(table_row, taskBody.firstChild);
addTask.addEventListener("click", () => {
    let task_value = task_input.value;
    let error = document.getElementById("error");
    if (task_value == "") {
        error.innerText = "*Please enter a task..!!!"
        // error.style.color = "red";
        return;
    } else {
        error.innerText = "";
    }




    // serial number
    let table_row = document.createElement("tr")
    taskBody.appendChild(table_row);
    taskCount++;
    let srNo = document.createElement("td");
    srNo.innerText = taskCount;
    table_row.appendChild(srNo);




    // task
    let tasktd = document.createElement("td");
    tasktd.innerText = task_value;
    table_row.appendChild(tasktd);

    // let d=new date();
    // d.getHours();

    // action buttons
    let actiontd = document.createElement("td");
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";
    completeBtn.className = "action-btn complete-btn";


    actiontd.appendChild(completeBtn);
    actiontd.appendChild(deleteBtn);
    table_row.appendChild(actiontd);


    // status
    let statustd = document.createElement("td");
    statustd.innerText = "Pending";
    table_row.appendChild(statustd);

    // delete
    deleteBtn.addEventListener("click", () => {
        taskBody.removeChild(table_row);
        updateSerialNumbers();
       
    });

    // task complete

    completeBtn.addEventListener("click", () => {
        if (statustd.textContent === "Pending") {
            statustd.textContent = "Completed";
            tasktd.classList.add("completed");

        } else {
            statustd.textContent = "Pending";
            tasktd.classList.remove("completed");
        }
        
    });
    task_input.value="";
});



function updateSerialNumbers() {
    const rows = taskBody.querySelectorAll("tr");
    let num = 1;
    rows.forEach(row => {
        row.children[0].textContent = num++;
    });
}

document.getElementById("clearallBtn").addEventListener("click", () => {
    taskBody.innerText = "";
    taskCount = 0;
});
// let task_input=document.getElementById("task_input");
