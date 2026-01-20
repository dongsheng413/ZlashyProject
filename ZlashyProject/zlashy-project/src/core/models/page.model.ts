import { IsOptional } from 'class-validator';

export class Pager {
  @IsOptional()
  public pageIndex?: string | number;

  @IsOptional()
  public pageSize?: string | number;

  @IsOptional()
  public total?: number;
}
