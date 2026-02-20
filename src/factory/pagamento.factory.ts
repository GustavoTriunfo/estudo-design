import { PagamentoCredito } from "src/strategies/pagamentoCredito";
import { PagamentoPix } from "src/strategies/pagamentoPix";
import { Strategies } from "src/strategies/strategies.interface";

export class PagamentoFactory{

 private static strategies: Record<string, Strategies> = {
    pix: new PagamentoPix,
    credito: new PagamentoCredito
 };

    static criar(tipo: string): Strategies{
        const strategy = this.strategies[tipo];

        if(!strategy){
            throw new Error("tipo de pagamento inválido!");
        }

        return strategy
    }

}