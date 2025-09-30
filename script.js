document.addEventListener("DOMContentLoaded", () => {
let contactForm = document.getElementById("contactForm");
if(contactForm){
    contactForm.addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(name === "" || email === "" || message === ""){
        alert("⚠ Please fill all fields!");
    } else if(!email.match(emailPattern)){
        alert("⚠ Please enter a valid email!");
    } else {
        alert("✅ Form submitted successfully!");
        this.reset();
    }
    });
    }
});

// To-Do List
function addTask(){
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();
    if(taskText === ""){ alert("⚠ Enter a task!"); return; }

    let li = document.createElement("li");
    li.textContent = taskText;

    let removeBtn = document.createElement("button");
    removeBtn.textContent = "X";
    removeBtn.className = "remove";
    removeBtn.onclick = function(){ li.remove(); }

    li.appendChild(removeBtn);
    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}