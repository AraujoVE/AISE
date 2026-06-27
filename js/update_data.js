async function updateSingleData(mainFile, extension, types){
    let fileInput = document.getElementById(`${extension}-upload`);
    let fileDescription = document.getElementById(`${extension}-filename`);
    let dt = new DataTransfer();

    if(types.includes(mainFile.type) || mainFile.name.toLowerCase().endsWith(`.${extension}`)){
        dt.items.add(mainFile);
    }
    else{
        alert(`Only ${extension} files are allowed.`);
        activateDeactivateIds([`${extension}-drop-zone`], [`${extension}-upload-loader`, `${extension}-display`])        
        return;        
    }
    fileInput.files = dt.files; 
    fileDescription.innerText = mainFile.name;
    activateDeactivateIds([`${extension}-display`], [`${extension}-upload-loader`, `${extension}-drop-zone`])
}

async function validateZip(mainFile) {
    console.log("IM HERE");
    try {
        const zip = await JSZip.loadAsync(mainFile);

        let pngFiles = [];
        let pngPaths = []
        let nonPngPaths = [];
        let dirs = []

        zip.forEach((relativePath, zipEntry) => {
            const isPng = relativePath.toLowerCase().endsWith(".png");

            if (zipEntry.dir){
                dirs.push(relativePath);
            }
            else if (isPng) {
                const blob = zipEntry.async("blob");
                pngFiles.push(
                    new File(
                        [blob],
                        zipEntry.name.split("/").pop(),
                        { type: "image/png" }
                    )
                );

                pngPaths.push(relativePath);
            }
            else {
                nonPngPaths.push(relativePath);
            }
        });

        if (dirs.length !== 1){
            return {
                valid: false,
                message: "The zip must be of a single folder with files inside."
            }
        }
        if (nonPngPaths.length !== 0){
            return {
                valid: false,
                message: "The files must be .png only."
            }
        }        
        let mainDir = dirs[0];
        let filesInsideFolder = pngPaths.filter(p => p.startsWith(`${mainDir}`));

        if (filesInsideFolder.length !== pngPaths.length){
            return {
                valid: false,
                message: "All the files must be inside the folder."
            }
        }
        return {
            valid: true,
            pngs: pngFiles
        }
    } catch (err) {
        return {
            valid: false,
            message: "Invalid ZIP file."
        };
    }
}

async function updateZipData(mainFile, extension, types){
    let fileInput = document.getElementById(`${extension}-upload`);
    let fileDescription = document.getElementById(`${extension}-filename`);
    let dt = new DataTransfer();

    const zipValidation = await validateZip(mainFile);
    if (!zipValidation.valid){
        activateDeactivateIds([`${extension}-drop-zone`], [`${extension}-upload-loader`, `${extension}-display`])        
        alert(zipValidation.message);
        return;
    }
    const pngs = zipValidation.pngs;
    for(png of pngs) dt.items.add(png);

    fileInput.files = dt.files; 
    fileDescription.innerText = mainFile.name;
    activateDeactivateIds([`${extension}-display`], [`${extension}-upload-loader`, `${extension}-drop-zone`])
}

async function updateFiles(files, extension, types){
    let dt;
    let mainButton = document.getElementById("update-data-button");
    if (!files || files.length === 0){
        activateDeactivateIds([`${extension}-drop-zone`], [`${extension}-upload-loader`, `${extension}-display`])        
        mainButton.classList.add("disabled");
        return;
    }
    if(extension === "zip"){
        await updateZipData(files[0], extension, types);
    }
    else{
        await updateSingleData(files[0], extension, types)
    }
    updateMainButton();
}

async function updateDataHandler(e){
    const jsonData = document.getElementById("json-upload");
    const tsvData = document.getElementById("tsv-upload");
    const zipData = document.getElementById("zip-upload");
}