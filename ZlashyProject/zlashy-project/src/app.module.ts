import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CoreModule } from './core/core.module';
import { DATABASE_CONFIG } from './configs/database.config';
import { TypeOrmModule } from '@nestjs/typeorm';

const typeOrmModule = DATABASE_CONFIG.map((o) => TypeOrmModule.forRoot(o));
const importModules = [...typeOrmModule, CoreModule];

@Module({
  imports: importModules,
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
