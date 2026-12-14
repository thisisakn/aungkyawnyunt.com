import Link from 'next/link'
import Image from 'next/image'
import getConfig from 'next/config'
const { publicRuntimeConfig } = getConfig()

const IMAGE_Domain = publicRuntimeConfig.NEXT_PUBLIC_ImageDomain;
const APP_DOMAIN = publicRuntimeConfig.NEXT_PUBLIC_AppDomain;

import styles from "./Tutorial.module.css";
import { ICategory } from 'app/types';
import { dateFormat } from 'app/utility/dateformat.function';
export default function Tutorial({ ...props }) {
  // let item = {
  //     id:"1",
  //     title:"this is title",
  //     image:"media/m1.png",
  //     link:"http://www.google.com",
  //     intro:"this is intro<br/>akn",
  //     created_at:"this is created at",
  //     categories:[]
  // }
  const item = props.item;
  const categories = item.categories.map((element: ICategory, index: number) => {
    return <Link key={"aButtonCategory" + element._id + index} href={APP_DOMAIN + "category/" + element.name.toLowerCase()} className={styles.categoryContainer} >
      {element.name}
    </Link>
  });
  const IMAGE_LINK = IMAGE_Domain + 'articles/'+item.image;
  return (
    <div className={styles.mainContainer}>
      <Link href={APP_DOMAIN + "tutorial/" + item.link} className={styles.imageContainer}>
        <Image
          alt={item.title}
          src={IMAGE_LINK}
          width={0}
          height={0}
          sizes="100vw"
          style={{ width: '100%', height: 'auto' }}
        />
      </Link>
      <div className={styles.body}>
        <div className={styles.categoryList}>
          {categories}
        </div>
        <div className={styles.titleContainer}>
          <Link href={APP_DOMAIN + "tutorial/" + item.link} className="componentArticleTitleCaption">
            {item.title}
          </Link>
        </div>
        <div className={styles.footerContainer}>
          <label className="componentArticleReleaseDate">{dateFormat(item.createdAt, "dd MMM yyyy")}</label>
          <Link
            href={APP_DOMAIN + "tutorial/" + item.link}
            className={styles.componentArticleAbutton}>
            Read  &nbsp;<i color="#ffffff" className={" fas fa-chevron-circle-right"} />
          </Link>
        </div>
      </div>
    </div>
  )
}
