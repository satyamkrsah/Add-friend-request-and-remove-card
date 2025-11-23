var h5 = document.querySelector("h5")
var add = document.querySelector(".add")
var remove = document.querySelector(".remove")
//var check =0

add.addEventListener("click", function(){
    h5.innerHTML = "Friends"
    h5.style.color = "Green"
    
})

remove.addEventListener("click", function(){
    h5.innerHTML = "Pari Rani"
    h5.style.color = "Blue"
})

// if(check == 0) {
//    h5.innerHTML = "Friends"
//     h5.style.color = "Green"   
//     add.innerHTML = "Remove Friens" 
//     check = 1
// } else{
//     h5.innerHTML = "pari Rani"
//     h5.style.color = "blue"
//     add.innerHTML = "Add Friens" 
//     check = 0

// }