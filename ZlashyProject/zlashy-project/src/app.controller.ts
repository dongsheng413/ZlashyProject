import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { NewsArticleFilterModel } from './models/news-article-filter.model';
import { BasicAuthGuard } from './core';
import {
  ApiTags,
  ApiBasicAuth,
  ApiOperation,
  ApiQuery,
  ApiParam,
  ApiOkResponse,
} from '@nestjs/swagger';
import { takeLast } from 'rxjs';

@UseGuards(BasicAuthGuard)
@ApiTags('Management NAM')
@ApiBasicAuth()
@Controller('api/')
export class AppController {
  constructor(private readonly appService: AppService) {}

  //新闻列表
  @Get('news-article-list')
  @ApiOperation({ summary: 'Get paged news articles list' })
  @ApiQuery({ name: 'newsTitle', required: false, example: 'Breaking news' })
  @ApiQuery({
    name: 'newsDescription',
    required: false,
    example: 'short description',
  })
  @ApiQuery({ name: 'pageIndex', required: false, example: 1 })
  @ApiQuery({ name: 'pageSize', required: false, example: 10 })
  @ApiQuery({ name: 'offset', required: false, example: 0 })
  @ApiOkResponse({
    description: 'Paged list and total count',
    schema: {
      example: [
        [
          {
            id: '1',
            newsTitle: 'Example title',
            newsDescription: 'Example desc',
            newsAuthor: 'Author',
            newsSource: 'Source',
            newsCategory: 'General',
            newsContent: 'Full content',
          },
        ],
        1,
      ],
    },
  })
  async getList(@Query() filter?: NewsArticleFilterModel) {
    const result = await this.appService.getPageNewsList(filter);
    return result;
  }

  //新闻详情
  @Get('news-article-detail/:id')
  @ApiOperation({ summary: 'Get news article detail by id' })
  @ApiParam({ name: 'id', required: true, example: '1' })
  @ApiOkResponse({
    description: 'News article detail',
    schema: {
      example: [
        {
          id: '1',
          newsTitle: 'Example title',
          newsDescription: 'Example desc',
          newsAuthor: 'Author',
          newsSource: 'Source',
          newsCategory: 'General',
          newsContent: 'Full content',
        },
      ],
    },
  })
  async detail(@Param('id') id: string) {
    return await this.appService.getNewsDetailById(id);
  }
}
