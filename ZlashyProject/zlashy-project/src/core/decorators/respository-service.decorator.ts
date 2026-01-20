import { Inject } from '@nestjs/common';

export const InjectMultiRepositoryService = (entity: any) =>
  Inject(`${entity.name}MultiRepositoryService`);
