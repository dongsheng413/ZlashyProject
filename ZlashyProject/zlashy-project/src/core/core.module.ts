import { Global, Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NewsArticleEntity } from 'src/entities/news-article.entity';
import { createEntityRepositoryProviders } from './factory/repository.factory';

const ENTITIES = [NewsArticleEntity];

@Global()
@Module({
  imports: [
    // 注册实体到 TypeOrmModule（让 TypeORM 识别实体）
    TypeOrmModule.forFeature(ENTITIES),
  ],
  providers: [...createEntityRepositoryProviders(ENTITIES)],
  controllers: [],
  exports: [...createEntityRepositoryProviders(ENTITIES)],
})
export class CoreModule implements OnModuleInit {
  public async onModuleInit(): Promise<void> {
    console.log('CoreModule 初始化完成，仓储服务已注册');
  }
}
