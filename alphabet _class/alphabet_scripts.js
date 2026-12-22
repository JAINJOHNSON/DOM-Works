



function displayA() {
    let screen = document.getElementById("screen")

    screen.innerHTML="<h1>Apple</h1>"
}


function liveScreen(event){
    // let screen = document.getElementById("screen") 

    let screen = document.querySelector("#screen")

    let value = event.target.value
    screen.innerHTML=`<h1>${value}</h1>`
    
}