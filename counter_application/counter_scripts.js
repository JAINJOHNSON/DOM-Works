

function handleIncrement() {
    let screen = document.querySelector("#screen")
    let cur_value = Number(screen.innerHTML)

    // console.log(typeof(cur_value))
    let new_value = cur_value+1
    screen.innerHTML=`${new_value}`
    
}

function handleDecrement() {
    let screen = document.querySelector("#screen")
    let cur_value = Number(screen.innerHTML)

    // console.log(typeof(cur_value))
    let new_value = cur_value-1
    screen.innerHTML=`${new_value}`
    
}

function handleReset() {
    let screen = document.querySelector("#screen")
    // let new_value = 0
    screen.innerHTML= 0;
    
}