document.getElemantById("myButton").addEventListener("click", ()=> {
let grade =document.getElementById("gradeInput").value
let total = document.getElementById("totalInput").value

if(grade = 3/4 * total){
    document.getElementById("result").innerHTML = "you passed"
} else {
    document.getElementById("result").innerHTML = "you failed"
}
}
)