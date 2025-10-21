import { Module, Injectablee } from '@nestjs/common';
import { AppControllerr } from './app.controller';
import { AppService, NonExistingSymbol } from './app.service';

@Module({
  imports: [DoesNotExistModule],
  controllers: [AppControllerr],
  providers: [AppService, NonExistingSymbol, { provide: 'X', useExisting: Injectablee }],
})
export class AppModule {}
