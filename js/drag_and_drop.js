// Reusable vars
const typePerExtension = {
    "json": ["application/json", ""],
    "tsv": ["text/tab-separated-values", "text/plain", ""],
    "zip": ["application/zip", ""]
}

// Window Redefinitions

function windowDragover (ev, dropZoneIdList) {
    const dropZones = dropZoneIdList.map(id => document.getElementById(`${id}-drop-zone`));
    const notContainsTarget = dropZones.filter(el => el.contains(ev.target)); 
    const fileItems = [...ev.dataTransfer.items].filter(item => item.kind === "file");
    if (fileItems.length > 0) {
        ev.preventDefault();
    
        if (notContainsTarget.length === 0) {
            ev.dataTransfer.dropEffect = "none";
        }
    }
}

function windowDrop(ev) {
    ev.preventDefault();
}

// Generic Dragover/Dragleave redefinitions

function dropZoneDragover(ev, extension) {
    const dropZone = document.getElementById(`${extension}-drop-zone`);

    const fileItems = [...ev.dataTransfer.items].filter(item => item.kind === "file");

    if (fileItems.length > 0) {
        ev.preventDefault();

        const hasValidFile = fileItems.some((item) => {
            const type = item.type; 
            console.log(`type = ${type}`);           
            return typePerExtension[extension].includes(type);
        });

        if (hasValidFile) {
            dropZone.classList.add("dragover");
            ev.dataTransfer.dropEffect = "copy";
        } else {
            ev.dataTransfer.dropEffect = "none";
        }
    }
}

function dropZoneDragleave(dropZoneId) {
    const dropZone = document.getElementById(`${dropZoneId}-drop-zone`);
    dropZone.classList.remove("dragover");
}

// Generic Drop redefinitions

function dropZoneHandler(ev, extension) {
    activateDeactivateIds([`${extension}-upload-loader`], [`${extension}-drop-zone`, `${extension}-display`])
    ev.preventDefault();
    const files = [...ev.dataTransfer.items].map(item => item.getAsFile()).filter(file => file);
    
    const dropZone = document.getElementById(`${extension}-drop-zone`);
    dropZone.classList.remove("dragover");
    updateFiles(files, extension, typePerExtension[extension]);
}

// Generic change file input trigger

function changeFile(ev, extension) {
    activateDeactivateIds([`${extension}-upload-loader`], [`${extension}-drop-zone`, `${extension}-display`])

    let files = ev.target.files;
    updateFiles(files, extension, typePerExtension[extension]);
}

// Generic cancel selection

function cancelFileSelection(extension){
    let fileDescription = document.getElementById(`${extension}-filename`);
    let fileInput = document.getElementById(`${extension}-upload`);
    let dt = new DataTransfer();
    
    fileDescription.innerText = ""
    fileInput.files = dt.files;

    activateDeactivateIds([`${extension}-drop-zone`], [`${extension}-upload-loader`, `${extension}-display`])
    updateMainButton();
}