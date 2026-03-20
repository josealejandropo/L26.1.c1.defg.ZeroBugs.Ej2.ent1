// Cl_vJuego.ts
export default class Cl_vJuego {
    inResultado;
    btCancelar;
    btAceptar;
    vista;
    constructor() {
        this.vista = document.getElementById("play");
        this.inResultado = document.getElementById("play_inResultado");
        this.btCancelar = document.getElementById("play_btCancelar");
        this.btAceptar = document.getElementById("play_btAceptar");
        this.mostrar();
    }
    get resultado() {
        return +this.inResultado.value;
    }
    // Metodos que Mostraran o Ocultaran los Datos
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
