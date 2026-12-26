const outcomeTable = document.getElementById("outcomes");
const updateButton = document.getElementById("update");

const seed = document.getElementById("gameSeed");
const spellsCastTotal = document.getElementById("spellsCasted");
const lookaheadLength = document.getElementById("lookahead");
const hasDF = document.getElementById("dfBuffActive");

const onscreens = document.getElementById("onscreens")
const si = document.getElementById("siSlotted");
const rb = document.getElementById("rbSlotted");
const di = document.getElementById("diSelect");

lookaheadLength.textContent = 30;

//seeded random function, courtesy of http://davidbau.com/archives/2010/01/30/random_seeds_coded_hints_and_quintillions.html
(function(a,b,c,d,e,f){function k(a){var b,c=a.length,e=this,f=0,g=e.i=e.j=0,h=e.S=[];for(c||(a=[c++]);d>f;)h[f]=f++;for(f=0;d>f;f++)h[f]=h[g=j&g+a[f%c]+(b=h[f])],h[g]=b;(e.g=function(a){for(var b,c=0,f=e.i,g=e.j,h=e.S;a--;)b=h[f=j&f+1],c=c*d+h[j&(h[f]=h[g=j&g+b])+(h[g]=b)];return e.i=f,e.j=g,c})(d)}function l(a,b){var e,c=[],d=(typeof a)[0];if(b&&"o"==d)for(e in a)try{c.push(l(a[e],b-1))}catch(f){}return c.length?c:"s"==d?a:a+"\0"}function m(a,b){for(var d,c=a+"",e=0;c.length>e;)b[j&e]=j&(d^=19*b[j&e])+c.charCodeAt(e++);return o(b)}function n(c){try{return a.crypto.getRandomValues(c=new Uint8Array(d)),o(c)}catch(e){return[+new Date,a,a.navigator.plugins,a.screen,o(b)]}}function o(a){return String.fromCharCode.apply(0,a)}var g=c.pow(d,e),h=c.pow(2,f),i=2*h,j=d-1;c.seedrandom=function(a,f){var j=[],p=m(l(f?[a,o(b)]:0 in arguments?a:n(),3),j),q=new k(j);return m(o(q.S),b),c.random=function(){for(var a=q.g(e),b=g,c=0;h>a;)a=(a+c)*d,b*=d,c=q.g(1);for(;a>=i;)a/=2,b/=2,c>>>=1;return(a+c)/b},p},m(c.random(),b)})(this,[],Math,256,6,52);

function fixedChoose(arr,x) {return arr[Math.floor(x*arr.length)];}


// get FtHof outcomes. Outputs in the format [gfdrs,out1,out2,backfire1,backfire2,failStatus]
function computeFthof(spellsCast,dfActive,seed,failChance) { 
    // see https://docs.google.com/document/d/16ZWUuF56qWjqXCEVhADkV7ImFEBk75YH-OEbMV0elDg for more info on calls and Fthof
    rowOutput = [];

    Math.seedrandom(seed+"/"+spellsCast);
    let gfdrs = Math.random();

    rowOutput.push(String(gfdrs).slice(0,7));

    // pre running random calls
    
    const call2Result = Math.random();
    const call3Result = Math.random();
    const call4Result = Math.random();
    const call5Result = Math.random();
    const call6Result = Math.random();
    const call7Result = Math.random();
    const call8Result = Math.random();
    const call9Result = Math.random();

    // success
    let successChoices = [];let seasonSuccessChoices = []

    successChoices.push("frenzy","lucky"); seasonSuccessChoices.push("frenzy","lucky");

    if (dfActive == false) {
        successChoices.push("click frenzy");
        seasonSuccessChoices.push("click frenzy");
    };
    
    if (call4Result<0.1) successChoices.push("cookie storm","cookie storm","blab");
    if (call5Result<0.1) seasonSuccessChoices.push("cookie storm","cookie storm","blab");

    if (call5Result<0.25) successChoices.push("building special");
    if (call6Result<0.25) seasonSuccessChoices.push("building special");

    if (call6Result<0.15) successChoices=["cookie storm drop"];
    if (call7Result<0.15) seasonSuccessChoices=["cookie storm drop"];

    if (call7Result<0.0001) successChoices.push("free sugar lump");
    if (call8Result<0.0001) seasonSuccessChoices.push("free sugar lump");

    rowOutput.push(fixedChoose(successChoices,call8Result));
    rowOutput.push(fixedChoose(seasonSuccessChoices,call9Result));

    // backfire
    let backfireChoices = [];let seasonBackfireChoices=[];

    backfireChoices.push("clot","ruin");
    seasonBackfireChoices.push("clot","ruin")

    if (call4Result<0.1) backfireChoices.push("cursed finger","elder frenzy");
    if (call5Result<0.1) seasonBackfireChoices.push("cursed finger","elder frenzy");

    if (call5Result<0.003) backfireChoices.push("free sugar lump");
    if (call6Result<0.003) seasonBackfireChoices.push("free sugar lump");

    if (call6Result<0.1) backfireChoices=["blab"];
    if (call7Result<0.1) seasonBackfireChoices=["blab"];

    rowOutput.push(fixedChoose(backfireChoices,call7Result));
    rowOutput.push(fixedChoose(seasonBackfireChoices,call8Result));

    
    if (gfdrs > 1-failChance){rowOutput.push(true)} else {rowOutput.push(false)}

    const backfireThreshold = Math.ceil(Math.max((1-0.15-gfdrs)/0.15,0))
    rowOutput.push(backfireThreshold)

    return rowOutput
};

function computegfd(spellsCast,seed) {
    Math.seedrandom(seed+"/"+spellsCast);
    let gfdrs = Math.random();

    let spells = [
        "conjure baked goods"
        , "force the hand of fate"
        , "stretch time"
        , "spontaneous edifice"
        , "haggler's charm"
        , "summon crafty pixies"
        , "resurrect abomination"
        , "diminish ineptitude"
    ];
    
   
    let outcome = fixedChoose(spells,gfdrs);
    Math.seedrandom();
    return outcome
};

function getFthofFail(onscreen=0,si=false,rb=false,di=0){
    let failChance = 0.15;

    if (di == 1) {failChance *= 0.1};
    if (di == -1) {failChance *= 5};

    const auraMult = 1 + (si?0.1:0) + (rb?0.01:0)

    failChance *= auraMult

    failChance += onscreen*0.15

    return failChance
}

function formatRows(outRow) {
    let noChangeDisplay
    let oneChangeDisplay
    
    if (outRow[5] == false){
        noChangeDisplay = outRow[1] + (outRow[3] == "elder frenzy"?(" (EF)"):"") + (outRow[3] == "free sugar lump"?(" (lump)"):"")
        oneChangeDisplay = outRow[2] + (outRow[4] == "elder frenzy"?(" (EF)"):"") + (outRow[4] == "free sugar lump"?(" (lump)"):"")
    } ;
    if (outRow[5] == true){
        noChangeDisplay = outRow[3] + (outRow[1] == "building special"?(" (BS)"):"") + (outRow[1] == "free sugar lump"?(" (lump)"):"")
        oneChangeDisplay = outRow[4] + (outRow[2] == "building special"?(" (BS)"):"") + (outRow[2] == "free sugar lump"?(" (lump)"):"")
    };

    return [`${outRow[0]} (${outRow[6]} onscreens)`,noChangeDisplay,oneChangeDisplay]
};

function computeAndDisplayRows(spells,lookahead,dfActive,gameSeed) {
    const failChance = getFthofFail(onscreens.valueAsNumber,si.checked,rb.checked,di.value) 
    
    console.log(spells,lookahead,dfActive);
    let rows = outcomeTable.getElementsByTagName("tr");
    
    for (let i = rows.length; i > 1; i--) {outcomeTable.removeChild(rows[i-1]);};
    console.log("rows cleared");

   // replace with new row implementation

    for (let i = 0; i < lookahead; i++){
        let row = formatRows(computeFthof(i+spells,dfActive,gameSeed,failChance));
        row.push(computegfd(i+spells,gameSeed));

        tableRow = outcomeTable.insertRow()

        tableRow.insertCell().textContent = (i+spells)

        row.forEach((element) => {tableRow.insertCell().textContent = element});
        
    }
};

function planFtHoF() {
    computeAndDisplayRows(spellsCastTotal.valueAsNumber,lookaheadLength.valueAsNumber,hasDF.checked,seed.value);
    console.log([si.checked,rb.checked,di.value])  
};
// updateButton.addEventListener("click",computeAndDisplayRows(spellsCastTotal,lookaheadLength,hasDF));
