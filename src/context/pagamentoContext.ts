import { Strategies } from "src/strategies/strategies.interface";

export class PagamentoContext{
    constructor(private strategy: Strategies){}

    executarPagamento(valor:number): string{
         return this.strategy.pagar(valor);
    }
}