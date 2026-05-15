const myVar = "global";

function checkscope() {
    const myVar = "local";
    document.getElementById("output").textContent = myVar;
}

checkscope();