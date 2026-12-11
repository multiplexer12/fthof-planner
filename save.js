function decodeSave(savefile) {
    savefile = savefile.replaceAll("%21END%21","").replaceAll("%3D","");
    return atob(savefile).split("|");
};

function grabSeed(decodedSavefile){
    // this is dark magic, I hope to never have to debug this again

    seed = decodedSavefile[2].split(";")[4] ;

    buildingsSave = decodedSavefile[5].split(";");

    wtSave = buildingsSave[7].split(",");
    grimoireSave = wtSave[4].split(" ");
    totalSpellsCasted = grimoireSave[2];

    return [seed,totalSpellsCasted]
}

function importSavePrompt() {
    save = prompt("Paste your save here")
    decoded = decodeSave(save)

    grimoireData = grabSeed(decoded)
    seed.value = grimoireData[0]
    spellsCastTotal.value = grimoireData[1]

}
