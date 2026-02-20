import {Strategies} from './strategies.interface'

export class PagamentoCredito implements Strategies{
    pagar(valor: number): string {
        return `valor de ${valor.toFixed(2)} foi pago com o cartão de crédito!`
    }
    
}