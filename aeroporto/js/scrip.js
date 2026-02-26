 class Voo {
    constructor(codigo, origem, destino, altitude = 0) {
        this.codigo = codigo;
        this.origem = origem;
        this.destino = destino;
        this.status = "No Pátio";
        this.altitude = altitude;
    }

    decolar() {
        if (this.status === "No Pátio" || this.status === "Pousado") {
            this.status = "Decolando";
            this.altitude = 500;
            return true;
        }
        return false;
    }

    pousar() {
        if (this.status === "Em Voo" || this.status === "Decolando") {
            this.status = "Pousado";
            this.altitude = 0;
            return true;
        }
        return false;
    }

    subir(metros) {
        if (this.status === "No Pátio" || this.status === "Pousado") return;
        this.altitude += metros;
        if (this.altitude > 0 && this.status === "Decolando") {
            this.status = "Em Voo";
        }
    }

    atualizarStatus(novoStatus) { this.status = novoStatus; }
    setOrigem(novaOrigem) { this.origem = novaOrigem; }
    setDestino(novoDestino) { this.destino = novoDestino; }
}

const meuVoo = new Voo("AD123", "Curitiba (CWB)", "São Paulo (CGH)", 0);

const elements = {
    badge: document.getElementById('status-badge'),
    airplane: document.getElementById('airplane'),
    altitude: document.getElementById('alt-val'),
    codigo: document.getElementById('cod-val'),
    origem: document.getElementById('origem-in'),
    destino: document.getElementById('destino-in'),
    json: document.getElementById('json-output'),
    btnDecolar: document.getElementById('btn-decolar'),
    btnPousar: document.getElementById('btn-pousar'),
    btnSubir: document.getElementById('btn-subir'),
    btnAtrasar: document.getElementById('btn-atrasar')
};

function render() {
    elements.badge.innerText = meuVoo.status;
    elements.altitude.innerText = meuVoo.altitude;
    elements.codigo.innerText = meuVoo.codigo;
    elements.origem.value = meuVoo.origem;
    elements.destino.value = meuVoo.destino;

    const y = meuVoo.altitude > 0 ? -60 : 0;
    const rotate = meuVoo.status === "Decolando" ? -25 : 0;
    const scale = meuVoo.status === "Em Voo" ? 1.4 : 1;
    elements.airplane.style.transform = `translateY(${y}px) rotate(${rotate}deg) scale(${scale})`;

    elements.btnDecolar.disabled = (meuVoo.status !== "No Pátio" && meuVoo.status !== "Pousado");
    elements.btnPousar.disabled = (meuVoo.status === "No Pátio" || meuVoo.status === "Pousado");
    elements.btnSubir.disabled = (meuVoo.status === "No Pátio" || meuVoo.status === "Pousado");

    elements.json.innerText = JSON.stringify(meuVoo, null, 2);
}

elements.btnDecolar.onclick = () => { meuVoo.decolar(); render(); };
elements.btnPousar.onclick = () => { meuVoo.pousar(); render(); };
elements.btnSubir.onclick = () => { meuVoo.subir(1000); render(); };
elements.btnAtrasar.onclick = () => { meuVoo.atualizarStatus("Atrasado"); render(); };
elements.origem.oninput = (e) => { meuVoo.setOrigem(e.target.value); render(); };
elements.destino.oninput = (e) => { meuVoo.setDestino(e.target.value); render(); };

render();