// Cl_cJuego.ts

import Cl_mJuego from "../models/Cl_mJuego.js";
import Cl_vJuego from "../views/Cl_vJuego.js";

export default class Cl_cJuego {
    private vista = new Cl_vJuego();
        callback: (juego: Cl_mJuego | null) => void; 

    constructor({callback, }: {callback: (juego: Cl_mJuego | null) => void;}) {

        this.callback = callback;
        this.vista.btCancelar.onclick = () => this.btCancelarOnclick();
        this.vista.btAceptar.onclick = () => this.btAceptarOnclick();
    }

        btCancelarOnclick() {
            this.callback(null);
            this.vista.ocultar();   }

        btAceptarOnclick() {
            this.callback(new Cl_mJuego({resultado: this.vista.resultado}))
        }
}