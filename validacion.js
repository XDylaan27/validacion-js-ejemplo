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
        mensaje.textContent = "Esta tratando de ingresar un valor no valido" 
        usuario.style.border = "5px red solid"

    }else if(!this.value){ 
        mensaje.textContent = "Campo requerido"
        usuario.style.border = "5px yellow solid"

    }else{
        mensaje.textContent = "bieen"
        usuario.style.border = "5px green solid"
    }
    this.value = this.value.replace(/[^a-z]/g, "");  
})  

// ----------------------------- PASSWORD VERIFICATION ----------------------------------

let password = document.getElementById("password")
let mensajepwd = document.getElementById("mensajepwd")

password.addEventListener("input", function() {
    // this.value = this.value.toLowerCase();
    if(/[^a-zA-Z0-9_-]/.test(this.value)){
        mensajepwd.textContent = "Esta tratando de ingresar un valor no valido" 
        this.style.border = "5px red solid"


    }else if(!this.value){ 
        mensajepwd.textContent = "Campo requerido"
        this.style.border = "5px yellow solid"

    }else if(this.value.length > 9) {
        mensajepwd.textContent = "bieen"
        this.style.border = "5px green solid"
    }else {
        mensajepwd.textContent = "minimo 10 caracteres"
        this.style.border = "5px orange solid"
    }
    this.value = this.value.replace(/[^a-zA-Z0-9-_]/g, "");
})


