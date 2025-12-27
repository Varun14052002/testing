let mode=document.getElementById("mode")
let bg=document.getElementById("bg")
let btn=document.getElementById("btn")

let lig_mode=false;

function change(){
     if(lig_mode){
        lig_mode=false;
        mode.textContent="Light mode avtivated"
        mode.style.color="black"
        btn.textContent="dark mode"
        bg.style.backgroundColor="white"
     }
     else{
        lig_mode=true
        mode.textContent="Darkmode avtivated"
        mode.style.color="white"
        btn.textContent="light mode"
        bg.style.backgroundColor="black"
     }
}