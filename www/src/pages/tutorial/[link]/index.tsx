import Image from 'next/image'
// import { useRouter } from 'next/router'
import Link from 'next/link'
import dynamic from "next/dynamic";

import MainLayout from 'app/components/layouts/MainLayout'
import Header from 'app/components/header';
import NotFound from 'app/components/items/notfound';
import RelatedArticle from 'app/components/items/relatedArticle';
import styles from 'app/styles/ArticleDetail.module.css';
import { dateFormat } from 'app/utility/dateformat.function';
// import HorizonalAdsense from 'app/components/googleAdsense/HorizonalAdsense';

// import FacebookShareButton from 'app/components/FacebookShareButton';
const FacebookShareButton = dynamic(() => import('app/components/FacebookShareButton'), {
  ssr: false, // Disable SSR for this component
});

import getConfig from 'next/config'
const { publicRuntimeConfig } = getConfig()

const NEXT_PUBLIC_ImageDomain = publicRuntimeConfig.NEXT_PUBLIC_ImageDomain;
const NEXT_PUBLIC_AppDomain = publicRuntimeConfig.NEXT_PUBLIC_AppDomain;

import { TApiResponse, ITutorialDetail, ICategory, ITutorialWithRelated, ITutorial } from 'app/types';
import { RestApi } from 'app/utility/RestApi';

// import SquareAdsense from 'app/components/googleAdsense/SquareAdsense';

interface IServierSideProps {
  params: {
    link: string
  }
}

interface IProps {
  article: ITutorial
  relatedItems: ITutorial[]
  statusCode: number
}
interface IArticleDetailElements {
  articleDetail: ITutorialDetail
}

export async function getServerSideProps(props: IServierSideProps) {
  // Fetch data from external API
  const { link } = props.params;

  const parameters = { link };

  const detailResult = await RestApi.post('api/v1/www/articles/get-article-by-link', parameters) as TApiResponse<ITutorialWithRelated>;
  if (detailResult.statusCode === 200) {
    const article = detailResult.data as unknown as ITutorialWithRelated;
    const relatedItems: ITutorial[] = article.relatedItems;
    return { props: { article, relatedItems, statusCode: detailResult.statusCode } }
  }
  else {
    return { props: { article: {}, relatedItems: [], statusCode: detailResult.statusCode } }
  }

}

const ArticleDetailElements = (props: IArticleDetailElements) => {
  const { articleDetail } = props
  /*
  _element.type => 
      1 for image, 
      2 for code, 
      3 for single code.
      4 for text, 
      5 for movie.
      
  */

  type TType = 'image' | 'code' | 'command' | 'text';
  const IMAGE_LINK = NEXT_PUBLIC_ImageDomain + 'articles/' + articleDetail.value;
  const valueElement = {
    image: <Image
      src={IMAGE_LINK}
      alt={articleDetail.title as string}
      width={0}
      height={0}
      sizes="100vw"
      style={{ width: '98%', height: 'auto' }}
    />,
    code: <code className={styles.codeBlock}>{articleDetail.value}</code>,
    command: <code className={styles.commandBlock}>{articleDetail.value}</code>,
    text: <div dangerouslySetInnerHTML={{
      __html: articleDetail.value?.replace(/\n/g, '<br>') as string
    }} >
    </div>
  }[articleDetail.type as unknown as TType];

  return <div className="componentArticleDetail">
    < div className="hCaption marginTop5px" > {articleDetail.title}</div>
    <div className="marginBottom5px marginTop5px"
      dangerouslySetInnerHTML={{
        __html: articleDetail.before_description ? articleDetail.before_description?.replace(/\n/g, '<br>') : ''
      }}
    ></div>
    {valueElement}
    < div dangerouslySetInnerHTML={{
      __html: articleDetail.after_description ? articleDetail.after_description?.replace(/\n/g, '<br>') : ''
    }
    }></div >
  </div >
}

export default function Index(props: IProps) {
  // const router = useRouter();
  // const { postId } = router.query;

  const { article, relatedItems, statusCode } = props;

  if (statusCode != 200) {
    return (
      <MainLayout title="Aung Kyaw Nyunt"
        head={
          <Header
            title="Article Not Found"

          />
        }
      >
        <NotFound message="Oops!  I may have chewed up the power cord." />
      </MainLayout>
    )
  }
  const categories = article.categories.map((element: ICategory, index: number) => {
    return (index === 0 ?
      <Link key={"abuttoncategory" + element._id} href={NEXT_PUBLIC_AppDomain + "category/" + element.name.toLowerCase()} className="componentArticleAbutton" >
        {element.name}
      </Link>
      :
      <Link key={"abuttoncategory" + element._id} href={NEXT_PUBLIC_AppDomain + "category/" + element.name.toLowerCase()} className="componentArticleAbutton marginLeft5px">
        {element.name}
      </Link>
    );
  });

  const relatedArticles = relatedItems.map((element: ITutorial, index: number) => {
    return (
      <RelatedArticle item={element} key={"relatedItem" + index} />
    );
  });

  const articleDetailsElement = article.articleDetails.map((articleDetail: ITutorialDetail) => {
    // type => 1 for image, 2 for code, 3 for text, 4 for movie.	
    return (
      <ArticleDetailElements key={articleDetail._id} articleDetail={articleDetail} />
    );
  });

  const authorImage = NEXT_PUBLIC_ImageDomain + 'akn.png'
  const IMAGE_LINK = NEXT_PUBLIC_ImageDomain + 'articles/' + article.image;
  return (
    <MainLayout title="Aung Kyaw Nyunt"
      head={
        <Header
          title={article.title}
          description={article.metaTag || article.intro}
          image={IMAGE_LINK}
          url={NEXT_PUBLIC_AppDomain + "tutorial/" + article.link}
        />
      }
    >
      {/* Start Header */}
      <div className={styles.ArticleDetailHeader}>
        <div className={styles.ArticleDetailHeaderInner}>
          <div className={styles.ArticleDetailHeaderInnerLeft}>
            <Image
              src={IMAGE_LINK}
              alt={article.title as string}
              className={styles.ArticleDetailImage}
              sizes="100vw"
              width={0}
              height={0}
              style={{ width: '100%', height: 'auto' }}
            />

          </div>

          <div className={styles.ArticleDetailHeaderInnerRight}>
            <div className={styles.ArticleDetailHeaderInnerRightTitle}>
              <h1 className="PageTitle"> {article.title}</h1>
              <label>Created At : {dateFormat(article.createdAt, "dd MMM yyyy")}</label>
              <div className="divFacebookShareContainer">
                <label>Sharing is Caring, Pls help to share with your friend</label>
                <FacebookShareButton
                  url={NEXT_PUBLIC_AppDomain + "tutorial/" + article.link}
                // quote={article.intro}
                />
              </div>
            </div>
            <div className={styles.ArticleDetailHeaderInnerRightCategory}>
              {categories}
            </div>
            <div className={styles.ArticleDetailHeaderInnerRightAuthor}>
              <div className={styles.ArticleDetailHeaderInnerRightAuthorImage}>
                <Image
                  src={authorImage}
                  alt="Aung Kyaw Nyunt" className={styles.AuthorImage}
                  width={0}
                  height={0}
                  sizes='100vw'
                  style={{ width: '100%', height: 'auto' }}
                />
              </div>
              <div className={styles.ArticleDetailHeaderInnerRightAuthorDetail}>
                <label>Author : Aung Kyaw Nyunt (Alex)</label><br/>

                <label>Technical Lead | Senior Software Engineer | Software Architect | Cloud Engineering | Generative AI & LLMs</label><br/>
               
                <Link key="aungkyawnyunt2004@gmail.com" href="mailto:aungkyawnyunt2004@gmail.com" className="email" >aungkyawnyunt2004@gmail.com</Link>
                
              </div>
            </div>
          </div>

        </div>
      </div>
      {/* End Header */}
      <div className="bodyAdvertisement">

      </div>
      {/* <div>
        <HorizonalAdsense />
      </div> */}
      {/* Start Body */}
      <div className={styles.ArticleDetailBody}>
        <div className={styles.ArticleDetailBodyInner}>
          <div className={styles.ArticleDetailBodyInnerLeft}>
            {/* <div className="divFacebookShareContainer">
              <label>Sharing is Caring, Pls help to share with your friend</label>
              <FacebookShareButton
                url={NEXT_PUBLIC_AppDomain + "tutorial/" + article.link}
                quote={article.intro}
              />
            </div> */}
            <div className={styles.ArticleIntro}
              dangerouslySetInnerHTML={{
                __html: article.intro.replace(/\n/g, '<br>')
              }}
            >
            </div>
            <div className={styles.ArticleDescription}
              dangerouslySetInnerHTML={{
                __html: article.description.replace(/\n/g, '<br>')
              }}>

            </div>

            <div className={styles.ArticleDetailContent}>
              {articleDetailsElement}
            </div>
          </div>

          <div className={styles.ArticleDetailBodyInnerRight}>
            <h3 className={styles.hCaption}>Here is you may also like.</h3>
            {relatedArticles}

          </div>
        </div>
      </div>
      {/* End Body */}

    </MainLayout>
  )
}
