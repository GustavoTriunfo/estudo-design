import { Controller, Get } from '@nestjs/common';
import { PagamentosService } from './pagamentos.service';

@Controller('pagamentos')
export class PagamentosController {
    constructor(private readonly pagamentosService: PagamentosService){}

    @Get()
    pagar(){
       return this.pagamentosService.pagar(888,"credito");
    }
}
