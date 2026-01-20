import { Transform } from 'class-transformer';
import { Pager } from 'src/core';

export class NewsArticleFilterModel extends Pager {
  @Transform((value) =>
    !!value.value && value.value !== 'null' ? value.value : null,
  )
  newsTitle?: string;

  @Transform((value) =>
    !!value.value && value.value !== 'null' ? value.value : null,
  )
  newsDescription?: string;

  offset?: number;
}
