
import React from "react";

import {  TCategory } from '@/types';
import { dateFormat } from '@/utility/dateformat.function';
import MainLayout from '@/layouts';

import SearchBox from '@/components/searchbox/search.component';
import OrderByBox from '@/components/orderbybox/orderbybox.component';
import Pagination from '@/components/pagination/paginate.component';
import Btn from '@/components/buttons/btn.component';

import styles from '@/styles/page.list.module.css';

const OrderBy = [
  { "value": 1, "name": "Category ID" },
  { "value": 2, "name": "Category Name" },
  { "value": 3, "name": "Creation Date" }
];

export default function CategoryListContainer({ ...props }) {
  const { header, showLoadingBox, categoryList, controller } = props;
  console.log('categoryList=>',categoryList)
  const { data, paginate={} } = categoryList;
  console.log('data=>',data)
  const categoriesRow = data.map((x: TCategory, i: number) => {
    // const categories = x.categories.map((category: TCategory) => {
    //   return <div key={'category' + category._id}>{category.name}</div>
    // })

    const starIcon = <i className={"far fa-star"} style={{ fontSize: 20, color: 'var(--theme)' }}></i>
    const parentCategories = x?.parentCategory?.map((pCategory: TCategory, pIndex: number)=> pCategory.name) || '';
    return (
      <tr key={"keytr" + i}>
        <td style={{ width: "13%" }}>{x._id}</td>
        <td style={{ width: "7%" }}>{x.name}</td>
        <td style={{ width: "20%" }}>{x.description}</td>
        <td style={{ textAlign: 'center', width: '15%' }}> {parentCategories}</td>
        <td style={{ width: "12%" }}>&nbsp;&nbsp;{dateFormat(x.updated_at || new Date(), "yyyy-MM-dd h:mm tt")}</td>
        <td style={{ width: "12%" }}>&nbsp;&nbsp;{dateFormat(x.created_at|| new Date(), "yyyy-MM-dd h:mm tt")}</td>
        <td style={{ padding: 5, width: '10%' }}>
          <div style={{ marginBottom: 5 }}>
            <Btn
              caption="Detail"
              btnType="btn-secondary"
              icon="info-circle"
              clickEvent={() => {
                controller.setShowLoadingBox(true);
                document.location = `/categories/${x._id}`;
              }}
            />
          </div>
          <div>
            <Btn
              caption="Delete"
              btnType="btn-danger"
              icon="times-circle"
            // clickEvent={(e) => onDeleteClick(e, x.id)}
            />
          </div>
        </td>
      </tr>
    );
  });
  return (
    <MainLayout
      head={header}
      showLoadingBox={showLoadingBox}
    >
      <div className={styles.mainContainer}>
        <div className={styles.mainContainerHead}>
          <div className={styles.mainContainerHeadLeft}>

            <OrderByBox
              orderby={OrderBy}
            // onOrderByChange={(e) => { setOrderBy(e.target.value) }}
            // onOrderTypeChange={(e) => { setOrderType(e.target.value) }}
            />

            <SearchBox

              onChange={controller.searchComponent.onSearchChange}

              onSearchClick={controller.searchComponent.onSearchClick}
              searchWord={controller.searchWord || ""}
            />

          </div>
          <div className={styles.mainContainerHeadRight}>
            <Btn
              caption="New"
              btnType="btn-primary"
              icon="plus-circle"
              clickEvent={() => {
                document.location = `/categories/new`;
              }}
            />
          </div>
        </div>
        <div className={styles.mainContainerBody}>
          <Pagination
            paginate={paginate}
            // styles={styles}
            root={"/categories"}
            // page_at={paginate?.page_at || 1}
            clickEvent={controller.searchComponent.onPaginateClick}
          />

          <table className={styles.tblListing}>
            <thead>
              <tr>
                <th>#ID</th>
                <th>Name</th>
                <th>Description</th>
                <th>Parent Category</th>
                <th>Updated At</th>
                <th>Created At</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {categoriesRow}
            </tbody>
          </table>

        </div>
      </div>
    </MainLayout>
  );
}