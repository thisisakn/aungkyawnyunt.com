import Category from '@/app/models/Category';
interface IProps {
  pageAt?: number,
  searchWord?: string,
  feature?: boolean,
  limit?: number,
  orderBy?: string,
  forThisMonth?: boolean,
}

export default new class GetCategoryList {
  async execute(_input: IProps) {
    const data = await new Category().aggregate([
      {
        $lookup: {
          from: 'Category',
          let: {
            parentId: { $ifNull: ['$parent_id', 0] },
          },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $ne: ['$$parentId', 0] },
                    {
                      $eq: [
                        '$_id',
                        {
                          $convert: {
                            input: '$$parentId',
                            to: 'objectId',
                            onError: null,
                            onNull: null,
                          },
                        },
                      ],
                    },
                  ],
                },
              },
            },
          ],
          as: 'parentCategory',
        },
      },
    ]);

    return { data };
  }
}
