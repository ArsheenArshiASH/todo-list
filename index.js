var form = document.getElementById("todoForm");
var addInput = document.getElementById("addInput");
var addBtn = document.getElementById("addBtn"); // call event on button 
var message = document.getElementById("message");
var taskHeading = document.getElementById("taskHeading");
var tasklist = document.getElementById("tasklist");
var deleteBtn = document.getElementById("deleteBtn");

// add function call
addBtn.addEventListener("click", addTask);

function addTask(e) {
  e.preventDefault();

  // xxxxxxxxxxxxx main function
  if (addInput.value.trim() != "") {
    //..........creating elements ..........
    var li = document.createElement("li"); // create li
    var content = document.createElement("div"); // create div1 === child 1
    content.className = "content";
    var buttonsDiv = document.createElement("div"); // create div2 === child 2
    buttonsDiv.className = "buttonContainer";

    var checkbox = document.createElement("input"); // content children check box === child 1
    checkbox.type = "checkbox";
    var span = document.createElement("span"); // create span === child 2 of content
    span.innerHTML = addInput.value;

    content.appendChild(checkbox);
    content.appendChild(span);

    var editBtn = document.createElement("button"); // create edit button child 1 of buttonsDiv
    editBtn.className = "editBtn";
    editBtn.innerHTML = "<i class='fa-solid fa-pen-to-square'></i>";

    var cutBtn = document.createElement("button"); // create cut button child 1 of buttonsDiv
    cutBtn.className = "cutBtn";
    cutBtn.innerHTML = "<i class='fa-solid fa-xmark'></i>";

    buttonsDiv.appendChild(editBtn);
    buttonsDiv.appendChild(cutBtn);

    li.appendChild(content);
    li.appendChild(buttonsDiv);
    tasklist.appendChild(li);

    //.........creating elements completed......

    addInput.value = ""; // empty the input box
    taskHeading.innerHTML = "Your Tasks"; // change from no task or cleared task
    message.innerHTML = ""; // so if first task was empty by adding new task the message will be removed

    deleteBtn.classList.remove("invisible"); // show delete all button

    //..........edit and cut function 
    buttonsDiv.addEventListener("click", function (event) {
      var clickedButton = event.target.closest("button");

      if (!clickedButton) return; //  prevent null errors

      if (clickedButton.classList.contains("cutBtn")) {
        li.remove(); // remove li element

        //  if all tasks deleted, reset heading and hide delete button
        if (tasklist.querySelectorAll("li").length === 0) {
          taskHeading.innerHTML = "No Tasks";
          deleteBtn.classList.add("invisible");
        }
      } else if (clickedButton.classList.contains("editBtn")) {
        var previousText = span.innerHTML;
        span.innerHTML = `<input type="text" placeholder="Edit Task here..." class="editInput" />`;
        
        //only find input inside this span, not globally
        var editInput = span.querySelector(".editInput");
        editInput.focus();
        editInput.value = previousText;

        buttonsDiv.remove();

        var save = document.createElement("button");
        save.className = "saveBtn";
        save.innerHTML = "<i class='fa-solid fa-bookmark'></i>";
        content.appendChild(save);

        save.addEventListener("click", function () {
          // prevent saving empty value
          if (editInput.value.trim() === "") {
            message.innerHTML = "Task cannot be empty!";
            editInput.style.border = "2px solid red";
          
            return;
          }
          span.innerHTML = editInput.value;
          save.remove();
          li.appendChild(buttonsDiv);
          message.innerHTML = "";
        });
      }
    });
  } else {
    message.innerHTML = "Please! Enter A task";
  }
}
//xxxxxxxxxxxxx main function ends

// xxxxxxxxxxxxxx  delete all function 
deleteBtn.addEventListener("click", deleteAll);
function deleteAll() {
  tasklist.innerHTML = "";
  message.innerHTML = "";
  taskHeading.innerHTML = "No Tasks"; 
  tasklist.appendChild(taskHeading);
  deleteBtn.classList.add("invisible");
}
// xxxxxxxxxxxxxxxxxxxx delete all function ends
