import { Column, PrimaryColumn } from 'typeorm';

export abstract class BaseEntity {
  @PrimaryColumn({ type: 'uniqueidentifier', name: 'id', comment: '主键' })
  public id: string;

  @Column({
    type: 'datetime',
    name: 'created_utc',
    nullable: true,
    comment: '系统-创建时间',
  })
  public createdUtc?: Date;

  @Column('int', {
    name: 'modified_id',
    nullable: true,
    comment: '系统-修改人',
  })
  public modifiedId?: number;

  @Column({
    type: 'datetime',
    name: 'modified_utc',
    nullable: true,
    comment: '系统-修改时间',
  })
  public modifiedUtc?: Date;

  @Column('bit', {
    name: 'is_deleted',
    default: false,
    comment: '系统-是否删除',
  })
  public isDeleted?: boolean = false;
}
