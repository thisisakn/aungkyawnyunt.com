
"use server";

import React, { useState } from "react";

import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();
import { TApiResponse, TCategory } from '@/types';

import CategoryListContainer from '@/containers/categories/ListCategory.container';
import { RestApi } from '@/utility/RestApi';

interface IProps {
  query: {
    searchWord: string,
    pageAt: number,
  },
  categoryList: TCategory[],
}

interface IServerSideProps {
  query: {
    pageAt?: number,
    searchWord?: string,
  },
  req: any,
}

export async function getServerSideProps(props: IServerSideProps) {
  const { req, query } = props;

  const token = req.cookies?.token;
  if (!token) {
    return {
      redirect: {
        destination: '/login',  // Where to redirect
        permanent: false,       // Temporary redirect (HTTP 302 by default)
      }
    };
  }

  const { pageAt, searchWord } = query;
  const parameters = {
    pageAt: (pageAt || 1) as number,
    orderBy: 1,
    orderType: 'desc',
    searchWord: searchWord,
  }
  console.log('token=>',token)
  const result = await RestApi.post('api/v1/dashboard/category/list', parameters, token) as TApiResponse<TCategory>;
  console.log('result===>>>', result);
  if (result.statusCode == 403) {
    return {
      redirect: {
        destination: '/login',
        permanent: false,  // Temporary redirect
      }
    }
  }
  const categoryList = result.data;
  return { props: { categoryList, query: query } }
}

export default function CategoryListController({ categoryList, query }: IProps) {
  const { searchWord } = query;
  const header = {
    title: "Categories List",
    description: "this is description",
    pageName: "Categories : List",
    activeLink: "categories",
  };

  const [_showLoadingBox, setShowLoadingBox] = useState(false);
  const [__searchWord, setSearchWord] = useState(searchWord);
  const [__orderBy, setOrderBy] = useState(1);
  const [__orderType, setOrderType] = useState("desc");

  const controller = {
    get imageDomain() { return publicRuntimeConfig.NEXT_PUBLIC_ImageDomain },

    get searchWord() { return __searchWord; },
    setSearchWord(value: string) { setSearchWord(value) },

    get showLoadingBox() { return _showLoadingBox },
    setShowLoadingBox(value: boolean) { setShowLoadingBox(value) },

    get getOrderBy() { return __orderBy },
    setOrderBy(value: number) { setOrderBy(value) },

    get getOrderType() { return __orderType },
    setOrderType(value: string) { setOrderType(value) },

    searchComponent: {
      onSearchChange: (e: { target: { value: React.SetStateAction<string>; }; }) => {
        setSearchWord(e.target.value);
      },

      onSearchClick: () => {
        document.location = `categories?pageAt=1&searchWord=${controller.searchWord||""}`
      },
      onPaginateClick: (e: React.MouseEvent<HTMLElement>, i: number) => {
        e.preventDefault();
        setShowLoadingBox(true);
        const url = `categories?pageAt=${i}${controller.searchWord ? "&searchWord=" + controller.searchWord : ""}`
        document.location = url
      }
    },
  };

  return (
    <CategoryListContainer
      header={header}
      categoryList={categoryList}
      controller={controller}
      showLoadingBox={_showLoadingBox}
    ></CategoryListContainer>
  )
}