let usuario = document.getElementById("usuario");
let mensaje = document.getElementById("mensaje")
usuario.addEventListener("input", function(){
    this.value = this.value.toLowerCase();
    if(/[^a-z0-9-.]/.test(this.value)){
        mensaje.textContent = "Esta tratando de ingresar un valor no valido" 
        usuario.style.border = "5px red solid"
        
    }else if(!this.value){ 
        mensaje.textContent = "Campo requerido"
        usuario.style.border = "5px yellow solid"
        
    }else if(this.value.length > 2) {
        mensaje.textContent = "bieen"
        usuario.style.border = "5px green solid"
    }else {
        mensaje.textContent = "minimo 3 caracteres"
        this.style.border = "5px orange solid"
        
    }
    // this.value = this.value.replace(/[^a-z0-9-.]/g, "");  
})  

// ----------------------------- PASSWORD VERIFICATION ----------------------------------

let password = document.getElementById("password")
let mensajepwd = document.getElementById("mensajepwd")
let mostrarpwd = document.getElementById("mostrarpwd")
let contadorpwd = document.getElementById("contadorpwd")
password.addEventListener("input", function() {
    // if(/[^\.]/.test(this.value)){
    //     mensajepwd.textContent = "Esta tratando de ingresar un valor no valido" 
    //     this.style.border = "5px red solid"

    // }else 
        if(!this.value){ 
        mensajepwd.textContent = "Campo requerido"
        this.style.border = "5px yellow solid"

    }else if(this.value.length > 9) {
        mensajepwd.textContent = "bieen"
        this.style.border = "5px green solid"

    }else {
        mensajepwd.textContent = "minimo 10 caracteres"
        this.style.border = "5px orange solid"

    }
    // this.value = this.value.replace(/[^\.]/g, "");

    contadorpwd.textContent = " (contraseña con: "+password.value.length+" caracteres)"
})

// boton de mostrar contraseña --------------------------------------------------
mostrarpwd.addEventListener("mousedown", function() {
    password.type = "text"
})
mostrarpwd.addEventListener("mouseup", function(){
    password.type = "password"
})

// funcion fortaleza de la contraseña ------------------------------------------------

let mensajefortaleza = document.getElementById("mensajefortaleza");

password.addEventListener("input", function() {
    fortalezapwd();
});

function fortalezapwd() {
    let valor = password.value;
    
    if (valor === "") {
        mensajefortaleza.textContent = "";
        mensajefortaleza.className = "";
        return;
    }
    
    let tieneMayuscula = /[A-Z]/.test(valor);
    let tieneMinuscula = /[a-z]/.test(valor);
    let tieneNumero = /[0-9]/.test(valor);
    let tieneEspecial = /[*!@#$%^&+=]/.test(valor);
    let longitud = valor.length;
    
    let puntaje = 0;
    
    if (tieneMayuscula) puntaje++;
    if (tieneMinuscula) puntaje++;
    if (tieneNumero) puntaje++;
    if (tieneEspecial) puntaje++;
    if (longitud >= 12) puntaje++;
    
    let nivel;
    let color;
    let mensaje;
    let barra = "";
    
    if (puntaje <= 2) {
        nivel = "Muy Débil";
        color = "bg-danger";
        mensaje = "Contraseña débil. Agrega más caracteres y variedad.";
    } else if (puntaje <= 3) {
        nivel = "Débil";
        color = "bg-warning";
        mensaje = "Contraseña mediocre. Puedes mejorarla.";
    } else if (puntaje <= 5) {
        nivel = "Fuerte";
        color = "bg-success";
        mensaje = "¡Excelente! Contraseña muy segura.";
    } else {
    }
    
    barra = `
        <div class="alert ${color} text-white">
            ${mensaje}
        </div>
    `;
    
    mensajefortaleza.innerHTML = barra;
}

// verificacion de intentos --------------------------------------------------
// ============ CONTADOR DE INTENTOS Y BLOQUEO (MEJORADO) ============

let intentosFallidos = 0;
let formularioBloqueado = false;
let entrar = document.getElementById("entrar");
let mensajeGeneral = document.getElementById("mensajeGeneral");
let contadorIntentos = document.getElementById("contadorIntentos");
let contadorRegresivo = document.getElementById("contadorRegresivo"); // Nuevo: para mostrar segundos

// Actualizar contador visual de intentos
function actualizarContador() {
    if (contadorIntentos) {
        contadorIntentos.textContent = `Intentos: ${intentosFallidos}/3`;
        contadorIntentos.className = intentosFallidos >= 3 ? "text-danger fw-bold" : 
                                    intentosFallidos > 0 ? "text-warning" : "text-muted";
    }
}

// Bloquear formulario con contador regresivo
function bloquearFormulario() {
    formularioBloqueado = true;
    
    // Deshabilitar campos
    usuario.disabled = true;
    password.disabled = true;
    entrar.disabled = true;
    if (mostrarpwd) mostrarpwd.disabled = true;
    
    // Mostrar mensaje inicial
    if (mensajeGeneral) {
        mensajeGeneral.textContent = "Formulario bloqueado por 3 intentos fallidos";
        mensajeGeneral.className = "text-danger fw-bold mt-2";
    }
    
    // Mostrar contador regresivo
    let segundos = 10;
    if (contadorRegresivo) {
        contadorRegresivo.textContent = `Espera ${segundos} segundos...`;
        contadorRegresivo.className = "text-danger fw-bold mt-2 d-block";
    }
    
    // Actualizar contador cada segundo
    const intervalo = setInterval(function() {
        segundos--;
        
        if (segundos > 0) {
            if (contadorRegresivo) {
                contadorRegresivo.textContent = `Espera ${segundos} segundos...`;
            }
        } else {
            clearInterval(intervalo);
            desbloquearFormulario();
        }
    }, 1000);
}

// Desbloquear formulario
function desbloquearFormulario() {
    formularioBloqueado = false;
    
    // Habilitar campos
    usuario.disabled = false;
    password.disabled = false;
    entrar.disabled = false;
    if (mostrarpwd) mostrarpwd.disabled = false;
    
    // Resetear contador
    intentosFallidos = 0;
    actualizarContador();
    
    // Ocultar contador regresivo
    if (contadorRegresivo) {
        contadorRegresivo.textContent = "";
        contadorRegresivo.className = "d-none";
    }
    
    // Mostrar mensaje de desbloqueo spera
    if (mensajeGeneral) {
        mensajeGeneral.textContent = "Formulario desbloqueado. Puedes intentar nuevamente.";
        mensajeGeneral.className = "text-success fw-bold mt-2";
        
        setTimeout(function() {
            if (mensajeGeneral) mensajeGeneral.textContent = "";
        }, 3000);
    }
}

// Validar formulario COMPLETO (incluyendo caracteres inválidos)
function validarFormulario() {
    let errores = [];
    
    // Validar usuario: mínimo 3 caracteres Y solo caracteres permitidos
    if (usuario.value.trim() === "") {
        errores.push("Usuario requerido");
    } else if (usuario.value.length < 3) {
        errores.push("Usuario debe tener mínimo 3 caracteres");
    } else if (/[^a-z0-9-.]/.test(usuario.value)) {
        errores.push("Usuario tiene caracteres no válidos");
    }
    
    // Validar contraseña: mínimo 10 caracteres
    if (password.value.trim() === "") {
        errores.push("Contraseña requerida");
    } else if (password.value.length < 10) {
        errores.push("Contraseña debe tener mínimo 10 caracteres");
    }
    
    // Validar fortaleza: al menos 3 requisitos
    let valor = password.value;
    let tieneMayuscula = /[A-Z]/.test(valor);
    let tieneMinuscula = /[a-z]/.test(valor);
    let tieneNumero = /[0-9]/.test(valor);
    let tieneEspecial = /[*!@#$%^&+=]/.test(valor);
    let requisitosCumplidos = 0;
    if (tieneMayuscula) requisitosCumplidos++;
    if (tieneMinuscula) requisitosCumplidos++;
    if (tieneNumero) requisitosCumplidos++;
    if (tieneEspecial) requisitosCumplidos++;
    
    if (valor.trim() !== "" && requisitosCumplidos < 3) {
        errores.push("Contraseña debe tener mayúsculas, minúsculas, números y caracteres especiales");
    }
    
    // Si hay errores, es un intento fallido
    if (errores.length > 0) {
        if (mensajeGeneral) {
            // mensajeGeneral.innerHTML = "❌ Errores:<br>• " + errores.join("<br>• ");
            mensajeGeneral.className = "text-danger fw-bold mt-2";
        }
        return false;
    }
    
    return true;
}

// Evento del botón de envío
if (entrar) {
    entrar.addEventListener("click", function(e) {
        e.preventDefault();
        
        // Si está bloqueado, no hacer nada
        if (formularioBloqueado) {
            if (mensajeGeneral) {
                mensajeGeneral.textContent = " Formulario bloqueado. Espera el tiempo indicado.";
                mensajeGeneral.className = "text-warning fw-bold mt-2";
            }
            return;
        }
        
        // Validar formulario 
        if (validarFormulario()) {
            // ✅ Éxito
            if (mensajeGeneral) {
                mensajeGeneral.textContent = "¡Formulario enviado correctamente!";
                mensajeGeneral.className = "text-success fw-bold mt-2";
            }
            
            // Limpiar campos
            usuario.value = "";
            password.value = "";
            
            // Resetear contador
            intentosFallidos = 0;
            actualizarContador();
            
            // Limpiar mensajes después de 2 segundos
            setTimeout(function() {
                if (mensajeGeneral) mensajeGeneral.textContent = "";
                if (mensaje) mensaje.textContent = "";
                if (mensajepwd) mensajepwd.textContent = "";
                if (mensajefortaleza) mensajefortaleza.innerHTML = "";
            }, 2000);
            
        } else {
            // ❌ Falló - sumar intento
            intentosFallidos++;
            actualizarContador();
            
            // Bloquear si llega a 3
            if (intentosFallidos >= 3) {
                bloquearFormulario();
            }
        }
    });
}

// Inicializar contador
actualizarContador();