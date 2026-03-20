// Cl_mEquipo.ts
export default class Cl_mEquipo {
    cntJuego;
    cntGanado;
    constructor() {
        this.cntJuego = 0;
        this.cntGanado = 0;
    }
    procesarJuego(j) {
        // Contador de Juegos
        this.cntJuego++;
        // Contador de Juegos Ganados
        if (j.resultado > 0) {
            this.cntGanado++;
        }
    }
    porcentaje() {
        //Validación
        if (this.cntJuego > 0) {
            return (this.cntGanado / this.cntJuego) * 100;
        }
        else
            return 0;
    }
}
