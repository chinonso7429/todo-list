const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
function removeTask(li){
    li.classList.add("hide");
     li.addEventListener("transitioned", () => li.remove());}




function addTask(){
    if(inputBox.value.trim() === '')
       {alert ("You must write something!");
    }
    else{
        let li=document.createElement('li');
        li.textContent = inputBox.value;
        listContainer.appendChild(li);
        setTimeout(() => li.classList.add("show"), 10);
        let span = document.createElement('span');
        span.textContent = "\u00d7";
        li.appendChild(span);

        }
        inputBox.value = "";
             saveData();

}
             listContainer.addEventListener("click", function(e){

     if(e.target.tagName === "LI"){
     e.target.classList.toggle("checked");
           saveData();
}
     else if(e.target.tagName === "SPAN"){
     removeTask(e.target.parentElement);

          saveData();
}});

function saveData(){
localStorage.setItem("tasks", listContainer.innerHTML);}
function showTasks(){
     listContainer.innerHTML = localStorage.getItem("tasks");}
showTasks();