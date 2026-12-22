


function handleTurnRed(){
    let headings = document.getElementsByTagName("h1")

    // for (let tag of headings){
    //     tag.style.color = "red"
    // }


    Array.from(headings).map(tag=>tag.style.color="Red")
}


function handleTurnGreen(){
    let headings = document.getElementsByTagName("h2")

    Array.from(headings).map(tag=>tag.style.color="Green")
}


function handleTurnOrange(){
    let headings = document.getElementById("Warning")
    headings.style.color = "Orange"
}


function handleTurnBlue(){
    let headings = document.getElementsByClassName("Superhero")

    Array.from(headings).map(tag=>tag.style.color="Blue")
}
