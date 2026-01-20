import { FindOperator, QueryRunner, SelectQueryBuilder } from 'typeorm';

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

export interface IRepositoryService<TEntity> {
  createQueryBuilder(
    alias?: string,
    queryRunner?: QueryRunner,
  ): SelectQueryBuilder<TEntity>;

  find(conditions?: FindConditions<TEntity>): Promise<TEntity[]>;
}
