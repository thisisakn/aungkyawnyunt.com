
import React from "react"
import Image from 'next/image'
import Link from 'next/link'

import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

import styles from './MainLayout.module.css'

import Header from '../header';


const { NEXT_PUBLIC_AppDomain:APP_DOMAIN, NEXT_PUBLIC_SITE_TITLE } = publicRuntimeConfig;

interface IMainLayout {
  children: React.ReactNode;
  head: React.ReactNode;
  title: string;
  isLoading?: boolean
}

export default function MainLayout({ children, ...props }: IMainLayout) {


  // useEffect(() => {
  //     var ads = document.getElementsByClassName("adsbygoogle").length;
  //     for (var i = 0; i < ads; i++) {
  //       try {
  //         (adsbygoogle = window.adsbygoogle || []).push({});
  //       } catch (e) { }
  //     }
  // }, []);

  return (
    <>
      {
        props.head ?
          props.head :
          <Header title={props.title || NEXT_PUBLIC_SITE_TITLE} />
      }
      {/* Begin Body */}
      {/* <div id="fb-root"></div> */}
      <div id="fb-root"></div>
      <div className={styles.mainViewPort}>
        {/* Start Header */}
        <div className={styles.mainHeaderContainer}>


          { /*START Square Google Adsense */}

          { /*END Square Google Adsense */}
          { /*START Global site tag (gtag.js) - Google Analytics*/}

          { /* END Global site tag (gtag.js) - Google Analytics*/}

          {/* Start Small Menu */}
          <div className={styles.menuSmallContainer}>
            <div className={styles.menuInnerContainer}>
              <div className={styles.menuInnerContainerSmallLeft}>
                <Link href="https://github.com/thisisakn" target="_blank">
                  GitHub
                </Link>
                <Link href="https://www.youtube.com/@aungkyawnyunt" target="_blank">
                  Youtube
                </Link>
                <Link href="https://www.linkedin.com/in/aungkyawnyunt" target="_blank">
                  Linkedin
                </Link>
              </div>
              <div className={styles.menuInnerContainerSmallRight}>

              </div>
            </div>
          </div>
          {/* END Small Menu */}

          {/* Start Big Menu */}
          <nav className={styles.menuBigContainer}>
            <div className={styles.menuInnerContainer}>
              <div className={styles.menuInnerContainerBigLeft}>
                <Link href="/" className={styles.MenuLogoLink}>

                  <Image
                    src="media/logo.svg"
                    alt="Aung Kyaw Nyunt"
                    width={0}
                    height={0}
                    sizes="100vw"
                    style={{ width: 'auto', height: '70%' }}
                  />
                  <label>aungkyawnyunt.com</label>
                </Link>
              </div>
              <div className={styles.menuInnerContainerBigRight}>
                <Link href={APP_DOMAIN}>
                  Home
                </Link>
                <Link href="/category/aws">
                  AWS
                </Link>
                 <Link href="/category/ai">
                  AI
                </Link>
                <Link href="/category/devops">
                  DevOps
                </Link>
                <Link href="/category/programming">
                  Programming
                </Link>

              </div>
            </div>
          </nav>

          {/* End Big Menu */}

          <div className={styles.menuLine}>
          </div>
        </div>

        {/* END Header */}



        {/* START Content */}
        <div className={styles.mainBodyContainer}>

          <div className={styles.bodyInnerContainer}>
            {children}
          </div>
          <div className={styles.AdsContainer}>

          </div>
        </div>

        {/* END Content */}

        {/* <HorizonalAdsense /> */}


        {/* Start Footer */}
        <div className={styles.mainFooterContainer}>

          <div className={styles.mainFooterInnerContainer}>

            <div className={styles.footerColumn}>

              <Link href="https://www.aungkyawnyunt.com">
                https://www.aungkyawnyunt.com
              </Link> <br />
              &#169; All right Reserved. Inspired Codes...

            </div>

            <div className={styles.footerColumn}>
              <div className={styles.footerCaption}>Channel</div>
              <div className={styles.footerParagraph}>
                <div className={styles.footerRow}>
                  <Link href="https://www.youtube.com/@Aung Kyaw Nyuntinfo" target="_blank">
                    Youtube
                  </Link>
                </div>
                <div className={styles.footerRow}>
                  <Link href="https://github.com/thisisakn" target="_blank">
                    GitHub
                  </Link>
                </div>
                <div className={styles.footerRow}>
                  <Link href="https://www.linkedin.com/in/aungkyawnyunt" target="_blank">
                    Linkedin
                  </Link>
                </div>
              </div>
            </div>

            <div className={styles.footerColumn}>
              <div className={styles.footerCaption}>Get In Touch</div>
              <div className={styles.footerParagraph}>
                <div className={styles.footerRow}>
                  <i className="fas fa-mobile-alt"></i>
                  <label className={styles.footerLabel}>+66 660609210</label>
                </div>
                <div className={styles.footerRow}>
                  <i className="fas fa-mail-bulk"></i>
                  <label className={styles.footerLabel}>{publicRuntimeConfig.NEXT_PUBLIC_Email}</label>
                </div>
                <div className={styles.footerRow}>
                  <i className="fas fa-dice-d20"></i>
                  <label className={styles.footerLabel}>
                    <Link href="https://www.linkedin.com/in/aungkyawnyunt">
                      Linkedin
                    </Link>
                  </label>
                </div>
              </div>
            </div>

            <div className={styles.footerColumn}>
              <div className={styles.footerCaption}>Rule and Policy</div>
              <div className={styles.footerParagraph}>
                <div className={styles.footerRow}>
                  <Link href="/privacy-policy">
                    Privacy Policy
                  </Link>
                </div>
                <div className={styles.footerRow}>
                  &nbsp;
                </div>
                <div className={styles.footerRow}>
                  &nbsp;
                </div>
              </div>
            </div>

          </div>
        </div>
        {/* END Footer */}



      </div >
      {/* End Body */}

    </>
  )
}
