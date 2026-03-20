// Cl_cEquipo.ts

import Cl_mEquipo from "../models/Cl_mEquipo.js";
import Cl_vEquipo from "../views/Cl_vEquipo.js";
import Cl_cJuego from "./Cl_cJuego.js";

export default class Cl_cEquipo {
    private mEquipo: Cl_mEquipo = new Cl_mEquipo();
    private vEquipo: Cl_vEquipo = new Cl_vEquipo();

    constructor () {
        this.vEquipo.btProcesar1Juego.onclick = () => this.procesar1Juego();
    }

        procesar1Juego(): void {
            new Cl_cJuego ({
                callback: (juego) => {
                    if (juego !== null) {
                        this.mEquipo.procesarJuego(juego);
                        this.vEquipo.reportar({ equipo: this.mEquipo, juego});
                    }
                }
            })
        }
}