// Cl_mJuego.ts
export default class Cl_mJuego {
    _resultado = 0;
    constructor({ resultado }) {
        this.resultado = resultado;
    }
    set resultado(r) {
        // Validación para que Solo Acepte 1 o 0    
        if (r !== 0 && r !== 1) {
            throw new Error("El Resultado Solo Puede Ser 1: Gano ó 0: Perdió.");
        }
        this._resultado = +r;
    }
    get resultado() {
        return this._resultado;
    }
}
