// Cl_vEquipo.ts
export default class Cl_vEquipo {
    lblPorcentaje;
    btProcesar1Juego;
    constructor() {
        this.lblPorcentaje = document.getElementById("body_lblPorcentaje");
        this.btProcesar1Juego = document.getElementById("body_btProcesar1Juego");
    }
    reportar({ juego, equipo }) {
        this.lblPorcentaje.innerHTML = `${equipo.porcentaje().toFixed(2)}`;
    }
}
