function decodeSave(savefile) {
    let savefile = savefile.replaceAll("%21END%21","").replaceAll("%3D","");
    return atob(savefile).split("|");
};

function grabSeed(decodedSavefile){
    // this is dark magic, I hope to never have to debug this again

    let seed = decodedSavefile[2].split(";")[4] ;

    let buildingsSave = decodedSavefile[5].split(";");

    let wtSave = buildingsSave[7].split(",");
    let grimoireSave = wtSave[4].split(" ");
    let totalSpellsCasted = grimoireSave[2];

    return [seed,totalSpellsCasted]
}

function importSavePrompt() {
    let save = prompt("Paste your save here")
    let decoded = decodeSave(save)

    let grimoireData = grabSeed(decoded)
    seed.value = grimoireData[0]
    spellsCastTotal.value = grimoireData[1]

}
