// Cl_vJuego.ts

export default class Cl_vJuego {
    
    inResultado: HTMLInputElement;
    btCancelar: any;
    btAceptar: any;
    vista: HTMLElement;

        constructor () {
            this.vista = document.getElementById("play") as HTMLElement;
            this.inResultado = document.getElementById("play_inResultado") as HTMLInputElement;
            this.btCancelar = document.getElementById("play_btCancelar");
            this.btAceptar = document.getElementById("play_btAceptar");
            
            this.mostrar();
        }

        get resultado(): number {
            return +this.inResultado.value  }

        // Metodos que Mostraran o Ocultaran los Datos

            mostrar(): void {
                if(this.vista === null) return;
                    this.vista.hidden = false;       }

            ocultar(): void {
                if(this.vista === null) return;
                    this.vista.hidden = true;       }
}