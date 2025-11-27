let relogio = document.getElementById("relogio")

function atualizarRelogio() {

    let horario = new Date();

    let hora = horario.getHours().toString().padStart(2, "0");
    let minuto = horario.getMinutes().toString().padStart(2, "0");
    let segundos = horario.getSeconds().toString().padStart(2, "0");

    let texto = hora + ":" + minuto + ":" +  segundos
    relogio.innerText = texto
}

atualizarRelogio()
setInterval(atualizarRelogio, 1000)


console.log("Testando conexão")

//cronometro
let cronometro = document.getElementById("cronometro")
let Iniciar = document.getElementById("Iniciar")
let parar = document.getElementById("parar")
let zerar = document.getElementById("zerar")

let tempo_cronometro = [0, 0, 0]
function atualizarCronometro(){
    tempo_cronometro[2]++;
    if(tempo_cronometro[2] == 60){
        tempo_cronometro[2] = 0
        tempo_cronometro[1] ++
    }
    if(tempo_cronometro[1] == 60){
        tempo_cronometro[1] = 0
        tempo_cronometro[0]++
    }

    cronometro.innerText = tempo_cronometro[0].toString().padStart(2, "0") + ":"
    + tempo_cronometro[1].toString().padStart(2, "0") + ":"
    + tempo_cronometro[2].toString().padStart(2, "0") 

}
let id
let ativo = false
parar.style.display = "none"
zerar.style.display = "none"
Iniciar.addEventListener("click", ()=>{
    if(ativo == false){
        id = setInterval(atualizarCronometro, 1000);
        ativo = true
        parar.style.display = "inline"
        zerar.style.display = "inline"
        Iniciar.style.display = "none"
    }
})
parar.addEventListener("click", ()=>{
    clearInterval(id)
    ativo = false
    parar.style.display = "none"
    Iniciar.style.display = "inline"
})
zerar.addEventListener("click", ()=>{
    tempo_cronometro = [0, 0, 0]
    cronometro.innerText = "00:00:00"
    zerar.style.display = "none"
})

//


let temportizador = document.getElementById("temporizador")
let tempo = document.getElementById("tempo")
let botao= document.getElementById("botao")

let tempo_temporizador
function atualizarTemporizador(){
    tempo_temporizador[2]--
    console.log("teste")
    
    if(tempo_temporizador[2] == -1){
        tempo_temporizador[2] = 59
        tempo_temporizador[1] --
    }
     if(tempo_temporizador[1] == -1){
        tempo_temporizador[1] = 59
        tempo_temporizador[0] --
    }
    
    temportizador.innerText = tempo_temporizador[0].toString().padStart(2, "0") + ":" 
    + tempo_temporizador[1].toString().padStart(2, "0") + ":"
    + tempo_temporizador[2].toString().padStart(2, "0")
}

let ativo_temporizador = false
botao.addEventListener("click", ()=>{
    if(ativo_temporizador == false){
    
        tempo_temporizador = [0, tempo.value, 0]
        setInterval(atualizarTemporizador, 1000)
        ativo_temporizador = true
    }
})


