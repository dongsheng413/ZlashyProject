import { Injectable } from '@nestjs/common';
import { NewsArticleFilterModel } from './models/news-article-filter.model';
import { NewsArticleEntity } from './entities/news-article.entity';
import { InjectMultiRepositoryService, MultiRepositoryService } from './core';

@Injectable()
export class AppService {
  constructor(
    @InjectMultiRepositoryService(NewsArticleEntity)
    private readonly newsArticleService: MultiRepositoryService<NewsArticleEntity>,
  ) {}

  //新闻列表
  async getPageNewsList(filter?: NewsArticleFilterModel) {
    const self = this;
    const offset =
      filter?.offset ??
      ((Number(filter?.pageIndex) || 1) - 1) * (Number(filter?.pageSize) || 10);
    const query = self.newsArticleService.readRepository
      .createQueryBuilder('newsArticle')
      .orderBy('newsArticle.created_utc', 'DESC')
      .skip(offset)
      .take(Number(filter?.pageSize) || 10);

    if (filter?.newsTitle) {
      query.andWhere('newsArticle.newsTitle LIKE :newsTitle', {
        newsTitle: `%${filter.newsTitle}%`,
      });
    }

    if (filter?.newsDescription) {
      query.andWhere('newsArticle.newsDescription LIKE :newsDescription', {
        newsDescription: `%${filter.newsDescription}%`,
      });
    }

    return await query.getManyAndCount();
  }

  //新闻详情
  async getNewsDetailById(id: string) {
    const self = this;
    const query = self.newsArticleService.readRepository.find({
      where: { id },
    });

    return await query;
  }
}
