export interface TDic {
  [key: string]: string | number | Date | boolean | null | undefined | TDic | TDic[] | string[];
}

export type TApiResponse<T> = {
  statusCode: number,
  data?: { data: T },
  message?: TDic
}


export interface TArticleDetail {
  _id?: string,
  article_id?: string,
  type?: string,
  asc_index?: number,
  title?: string,
  value?: string,
  before_description?: string,
  after_description?: string,
  created_at?: string,
  updated_at?: string,
  deleted_at?: string,

};

export type TCategory = {
  _id: string,
  name: string,
  image?: string,

  description: string,
  meta: string,
  parent_id: number,
  parentCategory?: TCategory[],
  created_at?: Date | string,
  updated_at?: Date | string,
  deleted_at: string
}

export type TFileInfo = {
  name: string,
  content: string
}


export type TArticle = {
  _id: string,
  title: string,
  link: string,
  isFeatured: boolean,
  hitCount: number,
  metaTag: string,
  description: string,
  image: string,
  intro: string,
  createdAt: string,
  updatedAt: string,
  categories: TCategory[],
  articleDetails: TArticleDetail[]
}