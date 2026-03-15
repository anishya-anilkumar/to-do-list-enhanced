const inputBox = document.getElementById("input-box");
const daysInput = document.getElementById("days");
const hoursInput = document.getElementById("hours");
const minsInput = document.getElementById("mins");
const secsInput = document.getElementById("secs");
const listContainer = document.getElementById("list-container");

function addTask(){

    if(inputBox.value === ''){
        alert("Please enter a task!");
    }

    else{

        let li = document.createElement("li");
        let taskText = inputBox.value;
        let days = parseInt(daysInput.value) || 0;
        let hours = parseInt(hoursInput.value) || 0;
        let mins = parseInt(minsInput.value) || 0;
        let secs = parseInt(secsInput.value) || 0;

        let timerText = "";

        if(days || hours || mins || secs){

            timerText = " (Deadline: " 
                        + days + "d "
                        + hours + "h "
                        + mins + "m "
                        + secs + "s)";

            
            let totalSeconds = days*86400 + hours*3600 + mins*60 + secs;

            
            setTimeout(function(){
                alert("Time over for task: " + taskText);
            }, totalSeconds * 1000);
        }

        li.innerHTML = inputBox.value + timerText;

        listContainer.appendChild(li);

        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }

    inputBox.value = "";
    daysInput.value = "";
    hoursInput.value = "";
    minsInput.value = "";
    secsInput.value = "";

    saveData();
}

listContainer.addEventListener("click", function(e){

    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
    }

    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }

}, false);

function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}

showTask();