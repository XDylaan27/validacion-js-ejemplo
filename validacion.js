let usuario = document.getElementById("usuario");
let mensaje = document.getElementById("mensaje")

// usuario.addEventListener("keydown", function(evento) {
//     // evento.preventDefault();
//     // alert(evento.code)
//     if (evento.keyCode === 8){
//         evento.preventDefault()
//         this.value = "borrando"
//     }

// })


usuario.addEventListener("input", function(){
    
    this.value = this.value.toLowerCase();
    if(/[^a-z]/.test(this.value)){
        //text-danger 
        mensaje.textContent = "Esta tratando de ingresar un valor no valido" 
        usuario.style.border = "5px red solid"


    }else if(!this.value){ 
        //text-danger 
        mensaje.textContent = "Campo requerido"
        
        usuario.style.border = "5px yellow solid"

    }else{
        //text-success
        mensaje.textContent = "bieen"
        usuario.style.border = "5px green solid"

    }
    this.value = this.value.replace(/[^a-zA-Z]/g, "");
})  



let password = document.getElementById("password")
// cambiarle mensaje a la contraseña para validar