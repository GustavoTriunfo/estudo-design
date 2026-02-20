import { Strategies } from "./strategies.interface";

export class PagamentoPix implements Strategies{
    pagar(valor: number): string{
        return `pagamento de ${valor.toFixed(2)} feito com pix!`
    }
}