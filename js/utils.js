function activateById(idString){
    console.log("Activate = ", idString);
    const activateEl = document.getElementById(idString);
    activateEl.classList.remove("d-none", "pe-none")
    activateEl.classList.add("d-flex", "pe-auto")
}

function deactivateById(idString){
    console.log("Deactivate = ", idString);
    const deactivateEl = document.getElementById(idString);
    deactivateEl.classList.remove("d-flex", "pe-auto")
    deactivateEl.classList.add("d-none", "pe-none")
}

function activateDeactivateIds(activateIds, deactivateIds){
    for(const ai of activateIds) activateById(ai);
    for(const di of deactivateIds) deactivateById(di);
}

function updateMainButton(){
    let mainButton = document.getElementById("update-data-button");
    for(const extension of ["json", "tsv", "zip"]){
        let curDisplay = document.getElementById(`${extension}-display`)
        if(!curDisplay.classList.contains("pe-auto")){
            mainButton.classList.add("disabled");
            return;
        }
    }
    mainButton.classList.remove("disabled");
}