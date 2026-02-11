document.addEventListener("DOMContentLoaded", () => {
    const inicio = new Date("2025-09-11T00:00:00");
    const hoje = new Date();
    const cal = document.getElementById("calendario");

    // Stats
    const diff = hoje - inicio;
    document.getElementById("stat-horas").innerText = Math.floor(diff/(1000*60*60)).toLocaleString();
    document.getElementById("stat-beijos").innerText = Math.floor(diff/(1000*60*60*2)).toLocaleString();

    // Calendário
    let d = new Date(inicio);
    while(d <= hoje) {
        let div = document.createElement("div");
        div.className = "dia" + (d.getDate() === 11 ? " especial" : "");
        div.innerText = d.toLocaleDateString("pt-BR");
        cal.appendChild(div);
        d.setDate(d.getDate() + 1);
    }

    // Relógio Live
    setInterval(() => {
        const now = new Date();
        const diffLive = now - inicio;
        document.getElementById("live-dias").innerText = Math.floor(diffLive/(1000*60*60*24));
        document.getElementById("live-horas").innerText = Math.floor((diffLive/(1000*60*60))%24).toString().padStart(2,'0');
        document.getElementById("live-min").innerText = Math.floor((diffLive/1000/60)%60).toString().padStart(2,'0');
        document.getElementById("live-seg").innerText = Math.floor((diffLive/1000)%60).toString().padStart(2,'0');
    }, 1000);
});