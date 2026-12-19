let tudus = [];
function addTuDu() {
    let name = document.getElementById("tudu-name").value;
    if(name == ""){
        return;
    }
    tudus.push(
        {
            name: name,
            checked: false,
            min: 1
        }
    )
    renderToDus();
    calculateTotalTime();
    document.getElementById("tudu-name").value = "";
}

function renderToDus() {
    let container = document.getElementById("tudu-container");

    container.innerHTML = ``;

    for (let index = 0; index < tudus.length; index++) {
        let tudu = tudus[index];
        let checked = "";
        if(tudu.checked){
            checked = "checked";
        }
        container.innerHTML += `<div class="tudu"><input onclick="checkTuDu(${index})" type="checkbox" id="tudu-name" ${checked}> <input oninput="setName(${index})" value="${tudu.name}" type="text" id="tudu-name${index}" class="tudu-name"> <input oninput="setTime(${index})" value="${tudu.min}" type="number" id="tudu-time${index}" class="tudu-time"><button class="deleteButton" onclick="deleteTuDu(${index})">Löschen</button></div>`;
    }
}

function checkTuDu(index) {
    let tudu = tudus[index];
    if(tudu.checked){
        tudu.checked = false;
    }else{
        tudu.checked = true;
    }
    calculateTotalTime();
}

function setTime(index) {
    let tudu = tudus[index];
    tudu.min = Number(document.getElementById("tudu-time" + index).value);
    calculateTotalTime();
}
function setName(index) {
    let tudu = tudus[index];
    tudu.name = Number(document.getElementById("tudu-name" + index).value);
    calculateTotalTime();
}
function calculateTotalTime() {
    let min = 0;
    for (let index = 0; index < tudus.length; index++) {
        const tudu = tudus[index];
        if(!tudu.checked){
            min += tudu.min;
        }
    }
    let hours = Math.floor(min / 60);
    min = Math.ceil(min - (hours * 60));
    let minText = " Minute";
    let hourText = " Stunde ";
    if(min <= 0){
        document.getElementById("total-time").textContent = "Fertig";
    }else{
        
        if(min >= 2){
            minText = " Minuten";
        }
        document.getElementById("total-time").textContent = min + minText;
    }
    if(hours >= 1){
        if(hours >= 2){
            hourText = " Stunden ";
        }
        document.getElementById("total-time").textContent = hours + hourText + min + minText;
    }
}
function deleteTuDu(index) {
    tudus.splice(index, 1);
    renderToDus();
    calculateTotalTime();
}
document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault(); // verhindert das Standard-Speichern des Browsers
        addTuDu();
    }
});
calculateTotalTime();
