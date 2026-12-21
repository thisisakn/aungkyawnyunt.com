import Link from 'next/link'
import Image from 'next/image'

import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

import MainLayout from 'app/components/layouts/MainLayout'
import Header from 'app/components/header';
import Article from 'app/components/items/Tutorial';
import Pagination from 'app/components/pagination/pagination';

import styles from 'app/styles/Home.module.css';

import { TApiResponse, ITutorial } from 'app/types';
import { RestApi } from 'app/utility/RestApi';
// import HorizonalAdsense from 'app/components/googleAdsense/HorizonalAdsense'

interface IServerSideProps {
  query: {
    pageAt?: number,
    searchWord?: string
  }

}
interface IProps {
  query: {
    searchWord: string
    pageAt: number
  },
  serverSideData: {
    data: ITutorial[]
    paginate: {
      total: number,
      pageAt: number,
      totalPages: number
    }
  }
}

export async function getServerSideProps(props: IServerSideProps) {
  // Fetch data from external API
  const { pageAt, searchWord } = props.query;
  const parameters = {
    pageAt: (pageAt || 1) as number,
    orderBy: 1,
    orderType: 'desc',
    searchWord: searchWord,
    limit: 6
  }
  const result = await RestApi.post('api/v1/www/articles/list', parameters) as TApiResponse<ITutorial>
  const { data: serverSideData } = result;
  return { props: { serverSideData, query: props.query } }
}

function Home({ serverSideData }: IProps) {
  const { data, paginate } = serverSideData;

  const ElementList = data.map((element, index) => <Article item={element} key={"listSmallItem" + index} />);

  return (
    <MainLayout title=""
      head={< Header title="Aung Kyaw Nyunt" />}
    >
      {/* Start Banner */}
      <div className={styles.mainContainer} >
        <div className={styles.bannerContainer}>
          {/* Start Banner LEFT */}
          <div className={styles.bannerContainerLeft} >
            <div className={styles.bannerDivInfo}>
              <div className={styles.bannerRowLeft}>
              </div>
              <div className={styles.bannerRowRight} >
                <div className={styles.divGreeting}>
                  Hello There! < br />
                  I&#39;m Aung Kyaw Nyunt (Alex).
                </div>
              </div>
            </div>
            <div className={styles.bannerDivInfo} >
              <div className={styles.bannerRowLeft}>
              </div>
              <div className={styles.bannerRowRight} >
                <div className={styles.bannerPosition}>
                 Technical Lead | Senior Software Engineer | Software Architect |<br /> AWS & Cloud Engineering | Generative AI & LLMs
                </div>
              </div>
            </div>

            {/* Start Banner Address */}
            {/* <div className={styles.bannerDivAddress}>
              <div className={styles.bannerRowIcon}>
                <i className="fas fa-mobile-alt" />
              </div>
              <div className={styles.bannerAddressDetail} >
                +66 660609210
              </div>
            </div> */}

            <div className={styles.bannerDivAddress} >
              <div className={styles.bannerRowIcon}>
                <i className="fas fa-mail-bulk" />
              </div>
              <div className={styles.bannerAddressDetail} >
                {publicRuntimeConfig.NEXT_PUBLIC_Email}
              </div>
            </div>

            <div className={styles.bannerDivAddress} >
              <div className={styles.bannerRowIcon}>
                <i className="fas fa-map-marker-alt" />
              </div>
              <div className={styles.bannerAddressDetail} >
                Yangon, Myanmar
              </div>
            </div>

            <div className={styles.bannerDivAddress} >
              <div className={styles.bannerRowIcon}>
                <i className="fas fa-dice-d20" />
              </div>
              <div className={styles.bannerAddressDetail} >
                https://www.aungkyawnyunt.com<br />
              </div>
            </div>
            {/* END Banner Address */}

            <div className={styles.bannerDivButtons}>
              <div className={styles.bannerRowLeft}>

              </div>
              <div className={styles.bannerAddressDetail} >

                <Link href="mailto:aungkyawnyunt2004@gmail.com" className={styles.btnHireMe}>
                  Contact Me
                </Link>
                <br /><br />
              </div>
            </div>


            {/* <div className={styles.bannerDivAddress} >
              <div className={styles.bannerRowIcon}>

              </div>
              <div className={styles.bannerAddressDetail} >
                {"My commitment is to deliver high-quality work with integrity, regardless of the project's size."}
              </div>
            </div> */}

          </div>

          {/* END Banner RIGHT */}
          <div className={styles.bannerContainerRight}>
            <Image
              src="/media/akn.png"
              className={styles.imgAkn}
              alt="logo"
              width={0}
              height={0}
              sizes="100vw"
              style={{ width: 'auto', height: '100%' }}
            />
          </div>
        </div>
      </div>
      {/* END Banner */}
      <div className="bodyAdvertisement" >

      </div>
      {/* Start AboutMe */}
      <div className={styles.bannerAboutMeContainer}>
        <div className={styles.bannerAboutMeInnerContainer}>

          <div className={styles.AboutMeTitle}>
            Professional Summary
          </div>
          <div className={styles.AboutMeDetail} >
            Technical Lead and Senior Software Engineer with 16+ years of experience in software engineering, system architecture, and technical leadership.<br/>
            Proven track record of leading engineering teams of up to 20 developers, delivering enterprise-scale applications, and driving digital transformation initiatives across insurance, fintech, e-commerce, and outsourcing domains.<br/>
            Strong expertise in Node.js, TypeScript, JavaScript, React.js, Vue.js, Python, PHP, Java, AWS, Docker, Jenkins, and CI/CD automation.<br/><br/>

            Experienced in designing scalable microservices architectures, modernizing legacy systems, implementing cloud migration strategies, and building high-performance, business-critical applications.<br/>
            Skilled in mentoring engineers, conducting code reviews, stakeholder management, and delivering secure, maintainable, and business-focused software solutions in Agile environments.

<br />
<br />
<br />

            I would be glad to offer you my creative services for: <br />
            ~Backend Engineer(NodeJs, PHP, Python) < br />
            ~Frontend Engineer. (ReactJs, NextJs) < br />
            ~Mobile Application Developer(ReactNative) < br />
            ~Cloud Engineering < br/>
            ~Cloud Solution Architect< br />
            ~Generative AI & LLMs< br />
          </div>

          <div className={styles.AboutMeTitle} >
            Core Competencies
          </div>
          <div className={styles.StatementDetail} >
            <ul className={styles.StatementUL}>
              <li>{'Software Architecture & System Design – Designing scalable enterprise systems and microservices architectures'}</li>
<li>{'Technical Leadership – Leading engineering teams, project ownership, and roadmap planning'}</li>
<li>{'Team Mentoring & Coaching – Mentoring developers, conducting code reviews, and knowledge sharing'}</li>
<li>{'Cloud Infrastructure (AWS) – AWS Lambda, ECS/Fargate, S3, API Gateway, Amplify, serverless deployments'}</li>
<li>{'CI/CD & DevOps – Jenkins, GitHub Actions, CodePipeline, Ansible, Docker, automated deployments'}</li>
<li>{'API Design & Integration – RESTful API, WebRTC, real-time messaging systems'}</li>
<li>{'Performance Optimization – System tuning, caching strategies, database optimization'}</li>
<li>{'Database Design & Management – MongoDB, PostgreSQL, MySQL, Redis, Elasticsearch'}</li>
<li>{'Agile / Scrum Methodologies – Sprint planning, backlog management, cross-functional collaboration'}</li>
<li>{'Stakeholder Communication – Translating technical solutions to business impact'}</li>
<li>{'Project Management & Strategic Planning – Planning, execution, and risk management for multi-team projects'}</li>
<li>{'Problem Solving & Critical Thinking – Root-cause analysis and solution design'}</li>
<li>{'Soft Skills – Conflict resolution, time management, decision making, continuous learning'}</li>
            </ul>
          </div>

          <div className={styles.AboutMeTitle} >
           Technical Skills
          </div>
          <div className={styles.StatementDetail} >
            <ul className={styles.StatementUL}>
              <li>Languages: TypeScript, JavaScript (ES6+), Node.js, Java, Python, PHP, C#</li>
              <li>Frontend & Mobile: React.js, Next.js, Vue.js, React Native, HTML5, CSS3, Apache Cordova </li>
              <li> {'Backend Frameworks: Express.js, Spring Boot, Laravel, Django, Flask, CodeIgniter'} </li>
              <li> {'Databases & Caching: PostgreSQL, MongoDB, MySQL/MariaDB, MS SQL Server, Redis, Elasticsearch, SQLite'}</li>
              <li>{'Cloud & DevOps: AWS (ECS/Fargate, Lambda, S3, API Gateway, Amplify), GCP, Azure, Docker, GitHub Actions, Jenkins, AWS CodePipeline, Ansible'} </li>
              <li>{'Messaging, Real-Time & Testing: Apache Kafka, RabbitMQ, WebRTC, WebSockets, unit and integration testing, Selenium'} </li>
              <li>{'AI-Assisted Development: Claude Code, Cursor, GitHub Copilot'} </li>
            </ul>
          </div>

        </div>
      </div>
      {/* END AboutMe */}

      {/* Start Latest  */}
      <div className={styles.divMainLatest} >
        <div className={styles.divInnerLatest}>
          <div className={styles.divTitleLatest}>
            My Tutorials
          </div>
          {/* <HorizonalAdsense currentPath="testAdsense" /> */}
          <div className={styles.divListContainer} >
            {ElementList}
          </div>
          <div className={styles.divPaginationContainer}>
            <Pagination
              paginate={paginate}
              root={`/tutorial/page`}
              clickEvent={(e: React.MouseEvent<HTMLElement>, i: number) => {
                e.preventDefault();
                document.location = `tutorial/page/${i}`
              }}
            />
          </div>
        </div>
      </div>
      {/* END Latest */}
      <div className="bodyAdvertisement" >

      </div>
      {/* Start Latest  */}
      <div className={styles.divMainLatest}>
        <div className={styles.divInnerLatest}>
          <div className={styles.divTitleLatest}>

          </div>
        </div>
      </div>
      {/* END Latest */}

    </MainLayout >
  )
}

export default Home
