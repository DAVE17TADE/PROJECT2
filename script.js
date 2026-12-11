function openn() {
    document.getElementById("bo").style.display = "none";
    document.getElementById("bc").style.display = "block";
    document.getElementById("menu").style.visibility = "initial";
    document.getElementById("menu").style.transform = "scale(100%)";
    document.getElementById("body").style.overflow = "hidden";

}

function closee() {
    document.getElementById("bo").style.display = "block";
    document.getElementById("bc").style.display = "none";
    document.getElementById("menu").style.visibility = "hidden";
    document.getElementById("menu").style.transform = "scale(0)";
    document.getElementById("body").style.overflow = "visible";
}