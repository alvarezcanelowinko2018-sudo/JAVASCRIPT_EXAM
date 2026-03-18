let pairs = [];


function validatePair(input){

    const regex = /^\s*([a-zA-Z0-9]+)\s*=\s*([a-zA-Z0-9]+)\s*$/;
    const match = input.match(regex);
    if(!match) return null;
    return {
        name: match[1],
        value: match[2]
    };
}

function addPair(){

    const input = document.getElementById("pairInput").value;
    const error = document.getElementById("error");
    const pair = validatePair(input);
    if(!pair){
        error.textContent = "Invalid format. Use: name=value (letters and numbers only)";
        return;
    }
    error.textContent = "";
    pairs.push(pair);
    document.getElementById("pairInput").value="";
    renderList();
}


function renderList(){

    const list = document.getElementById("pairList");
    list.innerHTML="";
    for(let i = 0; i < pairs.length; i++){
        let option = document.createElement("option");
        option.value = i;
        option.text = pairs[i].name + " = " + pairs[i].value;
        list.appendChild(option);
    }
}

function sortByName(){
    pairs.sort((a,b)=> a.name.localeCompare(b.name));
    renderList();
}

function sortByValue(){
    pairs.sort((a,b)=> a.value.localeCompare(b.value));
    renderList();
}

function deleteSelected(){
    const list = document.getElementById("pairList");
    let selected = [];
    for(let i = 0; i < list.selectedOptions.length; i++){
        selected.push(parseInt(list.selectedOptions[i].value));
    }
    pairs = pairs.filter(function(pair, index){
        return !selected.includes(index);
    });
    renderList();
}
