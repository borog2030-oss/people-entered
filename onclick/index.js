let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0; 


console.log(saveEl);


function increment(){

    // count = count + 1 
    count +=  1 
    countEl.textContent = count  //increment here
}
function reset(){
    count = 0
    countEl.textContent = count  //reset
}

function save(){
    let countStr = count + " - "
    saveEl.textContent += countStr   //save here
    // countEl.innerText = count
    saveEl.textContent = 0
    count = 0
}





// examples DATA TYPE
// 1.1 Number data
let point = 4
let bonusPoints = "10"

let totalPoints = point + bonusPoints

console.log(totalPoints)

// 1.2 string data " \ " use this line is not treat forwerd is not a sting....
let wish = "I'd Love to see the lion show \"The Lion King\"."
console.log(wish)