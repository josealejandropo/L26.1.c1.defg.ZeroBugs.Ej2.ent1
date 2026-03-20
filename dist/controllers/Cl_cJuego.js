// Cl_cJuego.ts
import Cl_mJuego from "../models/Cl_mJuego.js";
import Cl_vJuego from "../views/Cl_vJuego.js";
export default class Cl_cJuego {
    vista = new Cl_vJuego();
    callback;
    constructor({ callback, }) {
        this.callback = callback;
        this.vista.btCancelar.onclick = () => this.btCancelarOnclick();
        this.vista.btAceptar.onclick = () => this.btAceptarOnclick();
    }
    btCancelarOnclick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnclick() {
        this.callback(new Cl_mJuego({ resultado: this.vista.resultado }));
    }
}
