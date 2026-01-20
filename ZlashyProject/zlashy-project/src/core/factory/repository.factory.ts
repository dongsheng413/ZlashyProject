// src/core/repository.providers.ts
import { Provider } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import {
  MultiRepositoryService,
  RepositoryService,
} from '../services/repository.service';

// 为单个实体创建 RepositoryService Provider
export function createRepositoryServiceProvider<T>(
  entity: new () => T,
): Provider {
  return {
    provide: `${entity.name}RepositoryService`, // 实体专属 RepositoryService token
    useFactory: (dataSource: DataSource) => {
      const repository = dataSource.getRepository(entity);
      return new RepositoryService<T>(repository);
    },
    inject: [DataSource], // 注入 TypeORM 的 DataSource
  };
}

// 为单个实体创建 MultiRepositoryService Provider（匹配你的注入 token）
export function createMultiRepositoryServiceProvider<T>(
  entity: new () => T,
): Provider {
  return {
    provide: `${entity.name}MultiRepositoryService`, // 关键：和 InjectMultiRepositoryService 的 token 一致
    useFactory: (repoService: RepositoryService<T>) => {
      return new MultiRepositoryService<T>(repoService);
    },
    inject: [`${entity.name}RepositoryService`], // 依赖对应的 RepositoryService
  };
}

// 批量创建实体的仓储 Providers
export function createEntityRepositoryProviders(
  entities: Array<new () => any>,
): Provider[] {
  const providers: Provider[] = [];
  entities.forEach((entity) => {
    providers.push(createRepositoryServiceProvider(entity));
    providers.push(createMultiRepositoryServiceProvider(entity));
  });
  return providers;
}
