class Carta {
    constructor(emoji, id, juego) {
        this.emoji = emoji;
        this.id = id;
        this.estado = 'oculta'; // oculta | visible | resuelta
        this.juego = juego;

        this.elementoDOM = document.createElement('div');
        this.elementoDOM.classList.add('carta');
        this.elementoDOM.addEventListener('click', () => this.juego.manejarClick(this));
    }

    revelar() {
        if (this.estado !== 'oculta') return false;
        this.estado = 'visible';
        this.elementoDOM.classList.add('visible');
        this.elementoDOM.textContent = this.emoji;
        return true;
    }

    ocultar() {
        if (this.estado !== 'visible') return;
        this.estado = 'oculta';
        this.elementoDOM.classList.remove('visible');
        this.elementoDOM.textContent = '';
    }

    marcarResuelta() {
        this.estado = 'resuelta';
        this.elementoDOM.classList.remove('visible');
        this.elementoDOM.classList.add('resuelta');
    }
}

class Tablero {
    constructor(contenedorId, mensajeId) {
        this.contenedor = document.getElementById(contenedorId);
        this.mensaje = document.getElementById(mensajeId);
        this.emojisBase = [
            "😀", "😂", "🥰", "😎" , "🤔", "🙄", "😴", "🤢", "🤯", "🤠",
            "🤡", "👽", "👻", "🤖", "🎃", "😺", "🐶", "🦊", "🐻", "🐼",
            "🐨", "🐯", "🦁", "🐮", "🐷", "🐸", "🐵", "🐔", "🐧", "🐦",
            "🐤", "🦆", "🦅", "🦉", "🦇", "🐺", "🐗", "🐴", "🦄", "🐝",
            "🐛", "🦋", "🐌", "🐞", "🐜", "🦗", "🕷", "🦂", "🐢", "🐍"
        ];
        this.cartas = [];
        this.seleccionadas = [];
        this.paresResueltos = 0;
        this.bloqueado = false;

        this.iniciar();
    }

    iniciar() {
        this.contenedor.innerHTML = '';
        this.mensaje.textContent = '';
        this.cartas = [];
        this.seleccionadas = [];
        this.paresResueltos = 0;
        this.bloqueado = false;

        let emojisJuego = [...this.emojisBase, ...this.emojisBase];
        this.mezclar(emojisJuego);

        emojisJuego.forEach((emoji, index) => {
            const carta = new Carta(emoji, index, this);
            this.cartas.push(carta);
            this.contenedor.appendChild(carta.elementoDOM);
        });
    }

    mezclar(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    manejarClick(carta) {
        if (this.bloqueado) return;
        if (carta.estado !== 'oculta') return;

        carta.revelar();
        this.seleccionadas.push(carta);

        if (this.seleccionadas.length === 2) {
            this.verificarCoincidencia();
        }
    }

    verificarCoincidencia() {
        this.bloqueado = true;
        const [carta1, carta2] = this.seleccionadas;

        if (carta1.emoji === carta2.emoji) {
            carta1.marcarResuelta();
            carta2.marcarResuelta();
            this.paresResueltos++;
            this.seleccionadas = [];
            this.bloqueado = false;
            this.verificarFin();
        } else {
            setTimeout(() => {
                carta1.ocultar();
                carta2.ocultar();
                this.seleccionadas = [];
                this.bloqueado = false;
            }, 1000);
        }
    }

    verificarFin() {
        if (this.paresResueltos === this.emojisBase.length) {
            this.mensaje.textContent = 'Juego terminado';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Tablero('tablero', 'mensaje');
});