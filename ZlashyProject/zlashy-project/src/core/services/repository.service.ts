import { Global, Injectable } from '@nestjs/common';
import { IRepositoryService } from '../interfaces/repository.interface';
import {
  EntityManager,
  EntityMetadata,
  FindManyOptions,
  FindOperator,
  QueryRunner,
  Repository,
  SelectQueryBuilder,
} from 'typeorm';

declare type FindConditions<T> =
  | T
  | {
      [P in keyof T]?: T[P] extends Promise<infer U>
        ? FindCondition<U>
        : FindCondition<T[P]>;
    };

declare type FindCondition<T> =
  | FindConditions<T>
  | FindOperator<FindConditions<T>>;

@Global()
@Injectable()
export class RepositoryService<TEntity> implements IRepositoryService<TEntity> {
  public readonly manager: EntityManager;

  public readonly metadata: EntityMetadata;

  public readonly queryRunner?: QueryRunner;

  constructor(public readonly repository: Repository<TEntity>) {
    this.manager = this.repository.manager;
    this.metadata = this.repository.metadata;
    this.queryRunner = this.repository.queryRunner;
  }

  public createQueryBuilder(
    alias?: string,
    queryRunner?: QueryRunner,
  ): SelectQueryBuilder<TEntity> {
    return this.manager.createQueryBuilder<TEntity>(
      this.metadata.target as any,
      alias || this.metadata.targetName,
      queryRunner || this.queryRunner,
    );
  }

  public get target() {
    return this.metadata.target;
  }

  public find(conditions?: FindConditions<TEntity>): Promise<TEntity[]>;

  public find(options?: FindManyOptions<TEntity>): Promise<TEntity[]>;

  public find(
    optionsOrConditions?: FindManyOptions<TEntity> | FindConditions<TEntity>,
  ): Promise<TEntity[]> {
    return this.manager.find(
      this.metadata.target as any,
      optionsOrConditions as any,
    );
  }
}

@Global()
@Injectable()
export class MultiRepositoryService<TEntity> {
  constructor(public readonly readRepository: RepositoryService<TEntity>) {}
}
