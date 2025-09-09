/* ========== INDEX FILE JAVASCRIPT =========*/

var colorbtn = document.getElementById("btn")
var backgroundImg = document.getElementById("backgroundImg")
var backgroundtext = document.getElementById("backgroundText")

colorbtn.addEventListener("click", function(){
    backgroundImg.style.backgroundImage="none";
    backgroundtext.style.color="black"
    var red = Math.floor(Math.random()*256)
    var green = Math.floor(Math.random()*256)
    var blue = Math.floor(Math.random()*256)
    
    var randomColor = "rgb(" +red+ "," +green+ "," +blue+ ")"
    backgroundImg.style.backgroundColor = randomColor

})
