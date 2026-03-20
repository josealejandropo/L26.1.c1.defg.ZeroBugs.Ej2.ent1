// Cl_vEquipo.ts

import Cl_mJuego from "../models/Cl_mJuego.js";
import Cl_mEquipo from "../models/Cl_mEquipo.js";

export default class Cl_vEquipo {

    lblPorcentaje: HTMLElement;
    btProcesar1Juego: HTMLButtonElement;

    constructor() {
        this.lblPorcentaje = document.getElementById("body_lblPorcentaje") as HTMLLabelElement;
        this.btProcesar1Juego = document.getElementById("body_btProcesar1Juego") as HTMLButtonElement;
    }

        reportar({juego, equipo}: {juego: Cl_mJuego, equipo:Cl_mEquipo}): void {
            this.lblPorcentaje!.innerHTML = `${equipo.porcentaje().toFixed(2)}`;    }
}