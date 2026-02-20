import { Injectable } from '@nestjs/common';
import { PagamentoContext } from 'src/context/pagamentoContext';
import { PagamentoFactory } from 'src/factory/pagamento.factory';

@Injectable()
export class PagamentosService {

     pagar(valor: number, tipo: string): string{
        const strategy = PagamentoFactory.criar(tipo);
        const context = new PagamentoContext(strategy)
        
        return context.executarPagamento(valor); 
    }
}
