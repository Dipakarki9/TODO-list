let form = document.getElementById("todoForm");
    let text = document.getElementById("addtext");
    let todolist = document.getElementById("todoList");

  form.addEventListener("submit",(event)=> {  
    event.preventDefault();
    let  textvalue = text.value.trim();

if(textvalue === ""){
        return;
    }
let tasks = getTask();
    // tasks.push(textvalue); 
    tasks.push({
        task: textvalue,
        status: "pending"
    }); 
     saveTask(tasks);
     renderTask();
     text.value = "";

        

  });
function saveTask(tasks){
    localStorage.setItem("tasks",JSON.stringify(tasks));
   
}
function getTask(){
  let data = localStorage.getItem("tasks");
  return data ? JSON.parse(data) : [];


}

    function renderTask(){

    let tasks = getTask();

    todoList.innerHTML = "";

    tasks.forEach(function(data,index){

        let li = document.createElement("li");
    let span = document.createElement("span");
        span.innerText = data.task;

     
     let confirmbtn = document.createElement("button");
confirmbtn.innerText = "confirm";
confirmbtn.classList.add("confirm-btn");
confirmbtn.addEventListener("click",()=>{

    let tasks = getTask();

    tasks[index].status = "done";

    saveTask(tasks);

    renderTask();

});

let deltebtn = document.createElement("button");
deltebtn.innerText = "delete";
deltebtn.classList.add("delete-btn");
deltebtn.addEventListener("click",()=>{
    let answer = confirm("Are you sure you want to delete?");

    if(answer){
        let tasks = getTask();
            tasks.splice(index, 1); 
            saveTask(tasks);
             renderTask(); 
        }
 
});
if(data.status === "done"){

    span.style.textDecoration = "line-through";

    span.style.color = "gray";

    confirmbtn.style.display = "none";
}
 
    
li.append(span,confirmbtn,deltebtn);
todoList.append(li);
   
});
    }
    
    
renderTask();


    

    
 

