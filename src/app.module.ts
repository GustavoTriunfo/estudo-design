import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PagamentosModule } from './pagamentos/pagamentos.module';
import { StrategiesModule } from './strategies/strategies.module';
import { PagamentosController } from './pagamentos/pagamentos.controller';
import { PagamentosService } from './pagamentos/pagamentos.service';
import { FactoryModule } from './factory/factory.module';
import { ContextModule } from './context/context.module';

@Module({
  imports: [PagamentosModule, StrategiesModule, FactoryModule, ContextModule],
  controllers: [AppController, PagamentosController],
  providers: [AppService, PagamentosService],
})
export class AppModule {}
