import { BaseEntity } from 'src/core';
import { Column, Entity, Index } from 'typeorm';

@Index('pk_news_article', ['id'], { unique: true })
@Entity('news_article', { schema: 'dbo' })
export class NewsArticleEntity extends BaseEntity {
  @Index()
  @Column('varchar', {
    name: 'news_title',
    nullable: true,
    length: 255,
    comment: '新闻主题',
  })
  newsTitle: string;

  @Column('text', {
    name: 'news_description',
    nullable: true,
    comment: '新闻描述',
  })
  newsDescription: string;

  @Column('text', {
    name: 'news_content',
    nullable: true,
    comment: '新闻完整内容',
  })
  newsContent: string;

  @Column('varchar', {
    name: 'news_author',
    nullable: true,
    length: 255,
    comment: '新闻作者',
  })
  newsAuthor: string;

  @Column('varchar', {
    name: 'news_source',
    nullable: true,
    length: 255,
    comment: '新闻来源',
  })
  newsSource: string;

  @Column('varchar', {
    name: 'news_category',
    nullable: true,
    length: 255,
    comment: '新闻类型',
  })
  newsCategory: string;
}
