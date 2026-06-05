let userInput = document.getElementById("userInput");
let keyCodeList = document.getElementById("keyCodeList");
// let userValue = userInput.value;

userInput.addEventListener("keydown", function(event){
    let userValue = event.key;
    let listEl = document.createElement("li");
    listEl.textContent = userValue;
    keyCodeList.append(listEl);
})