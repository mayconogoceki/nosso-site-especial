const inicio = new Date("2025-09-11T00:00:00");
const agora = new Date();
const dias = Math.floor((agora - inicio) / (1000 * 60 * 60 * 24));
document.getElementById("tempoCard").innerText = `${dias} dias de nós`;