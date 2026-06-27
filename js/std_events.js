function inputFileEvent(extension){
    let input = document.getElementById(`${extension}-upload`);
    let dropZone = document.getElementById(`${extension}-drop-zone`);
    let cancelSelection = document.getElementById(`${extension}-cancel-selection`);

    dropZone.addEventListener("dragover", (ev) => {dropZoneDragover(ev, extension)});
    dropZone.addEventListener("dragleave", () => {dropZoneDragleave(extension)});
    dropZone.addEventListener("drop", (ev) => {dropZoneHandler(ev, extension)});
    input.addEventListener("change", (ev) => {changeFile(ev, extension)});
    cancelSelection.addEventListener("click", () => {cancelFileSelection(extension)})
}

document.addEventListener("DOMContentLoaded", function () {
    const fileTypes = ["json", "tsv", "zip"];
    const updateData = document.getElementById("update-data-button");

    for(const extension of fileTypes) inputFileEvent(extension);
    window.addEventListener("drop", windowDrop);
    window.addEventListener("dragover", (ev) => {windowDragover(ev, fileTypes)});
    updateData.addEventListener("click", updateDataHandler)
});
