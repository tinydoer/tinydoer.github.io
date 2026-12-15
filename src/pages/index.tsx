import type { ReactNode } from "react";
import Layout from "@theme/Layout";
import Heading from "@theme/Heading";
import Head from "@docusaurus/Head";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useBrokenLinks from "@docusaurus/useBrokenLinks";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Translate, { translate } from "@docusaurus/Translate";
import {
  ALargeSmall,
  BarChart3,
  Bell,
  Briefcase,
  CalendarCheck,
  GitBranch,
  HeartHandshake,
  Leaf,
  Lock,
  PawPrint,
  PersonStanding,
  PlayCircle,
  Share2,
  Smartphone,
  Sprout,
  Users,
} from "lucide-react";
import { CONTENT_STATS, STORE_LINKS } from "@site/src/data/product";
import HeroDemo from "@site/src/components/HeroDemo";
import CardCarousel from "@site/src/components/CardCarousel";

import styles from "./index.module.css";

function StoreButtons(): ReactNode {
  const stores = [
    { label: "App Store", href: STORE_LINKS.appStore },
    { label: "Google Play", href: STORE_LINKS.googlePlay },
  ];
  return (
    <div className={styles.storeButtons}>
      {stores.map((s) =>
        s.href ? (
          <a
            key={s.label}
            href={s.href}
            className={styles.storeButton}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Smartphone size={18} strokeWidth={1.75} aria-hidden />
            <span>
              <small>
                <Translate id="home.store.download">下載</Translate>
              </small>
              {s.label}
            </span>
          </a>
        ) : (
          <span
            key={s.label}
            className={`${styles.storeButton} ${styles.storeButtonPending}`}
          >
            <Smartphone size={18} strokeWidth={1.75} aria-hidden />
            <span>
              <small>
                <Translate id="home.store.comingSoon">即將上架</Translate>
              </small>
              {s.label}
            </span>
          </span>
        ),
      )}
    </div>
  );
}

/** 依語系挑 App 截圖（static/img/screens/<name>_zh.jpg 或 _en.jpg）。 */
function useScreen(name: string): string {
  const { i18n } = useDocusaurusContext();
  const suffix = i18n.currentLocale === "en" ? "en" : "zh";
  return useBaseUrl(`/img/screens/${name}_${suffix}.jpg`);
}

function Phone({ src, alt }: { src: string; alt: string }): ReactNode {
  return (
    <div className={styles.phone}>
      <img src={src} alt={alt} loading="lazy" />
    </div>
  );
}

function Hero(): ReactNode {
  return (
    <header className={styles.hero}>
      <div className={`container ${styles.heroInner}`}>
        <div className={styles.heroText}>
          <img
            className={styles.heroIcon}
            src={useBaseUrl("/img/app-icon.svg")}
            alt=""
            width={88}
            height={88}
          />
          <Heading as="h1" className={styles.heroTitle}>
            TinyDoer
            <span className={styles.heroLocalName}>
              <Translate id="home.hero.localName">日日微動</Translate>
            </span>
          </Heading>
          <p className={styles.heroTagline}>
            <span className={styles.heroQuestion}>
              <Translate id="home.hero.question">上班坐太久導致肩頸僵硬？</Translate>
            </span>{" "}
            <Translate id="home.hero.tagline">
              5 分鐘、不流汗、辦公室和居家就能做的微運動
            </Translate>
          </p>
          <p className={styles.heroLead}>
            <Translate
              id="home.hero.lead"
              values={{
                trees: CONTENT_STATS.trees,
                skills: CONTENT_STATS.skills,
              }}
            >
              {
                "全民居家和辦公室微運動養成 App。整天坐著、一直沒養成運動習慣？{trees} 棵技能樹、{skills} 個技能，從牆壁伏地挺身這種做得到的小動作開始，逐步建立肌力、活動力與運動習慣。不用上健身房，在家或辦公室就能練。"
              }
            </Translate>
          </p>
          <a className={styles.heroPill} href="#characters">
            <PawPrint size={18} strokeWidth={2} aria-hidden />
            <Translate id="home.hero.characters">
              貓總監、柴犬課長等 5 位動物同事陪你練
            </Translate>
          </a>
          <div id="download">
            <StoreButtons />
          </div>
        </div>
        <div className={styles.heroVisual}>
          <HeroDemo />
        </div>
      </div>
    </header>
  );
}

type Feature = { icon: ReactNode; title: string; body: string };

function Features(): ReactNode {
  // 依市場優先順序：先講上班族用得到的（辦公室模式、伸展、久坐提醒），
  // 再講養成習慣的核心（技能樹、課表、圖解），最後是熟齡族群（平衡、長輩模式）。
  const features: Feature[] = [
    {
      icon: <Briefcase size={26} strokeWidth={1.75} aria-hidden />,
      title: translate({ id: "home.feature.office.title", message: "辦公室模式" }),
      body: translate({
        id: "home.feature.office.body",
        message:
          "在座位旁按一下，挑 3 個站著或坐著就能做的動作，每個一組，幾分鐘就好，不會流汗。",
      }),
    },
    {
      icon: <Leaf size={26} strokeWidth={1.75} aria-hidden />,
      title: translate({ id: "home.feature.stretch.title", message: "伸展與活動度" }),
      body: translate({
        id: "home.feature.stretch.body",
        message:
          "從頸部側伸展、背後擴胸開始，到站姿髖屈肌伸展和下犬式，把坐了一整天的僵硬慢慢打開。",
      }),
    },
    {
      icon: <Bell size={26} strokeWidth={1.75} aria-hidden />,
      title: translate({ id: "home.feature.reminder.title", message: "每日提醒與久坐提醒" }),
      body: translate({
        id: "home.feature.reminder.body",
        message:
          "在你選的時間提醒你練習，當天已經練過就不吵你。上班日還可以每 45、60 或 90 分鐘提醒你起來動一下，週末和下班後不提醒。",
      }),
    },
    {
      icon: <GitBranch size={26} strokeWidth={1.75} aria-hidden />,
      title: translate({ id: "home.feature.tree.title", message: "七棵技能樹" }),
      body: translate({
        id: "home.feature.tree.body",
        message:
          "推、拉、腿、核心、肩頸體態、平衡、伸展與活動度，徒手或一條彈力繩就能練。各自從最簡單的一步開始，連續兩次達標就解鎖下一階。",
      }),
    },
    {
      icon: <CalendarCheck size={26} strokeWidth={1.75} aria-hidden />,
      title: translate({ id: "home.feature.plan.title", message: "今日課表自動排好" }),
      body: translate({
        id: "home.feature.plan.body",
        message:
          "依你的時間、器材和目標排好今天的動作，太簡單或太難會自動調整。沒時間就用 Tiny 模式只做一個。",
      }),
    },
    {
      icon: <PlayCircle size={26} strokeWidth={1.75} aria-hidden />,
      title: translate({ id: "home.feature.demo.title", message: "動作圖解示範" }),
      body: translate({
        id: "home.feature.demo.body",
        message:
          "每個動作都有會動的圖解，標出練到的部位與動作重點。示範角色可以選新人，也可以換成貓總監、熊經理、柴犬課長、兔子人資或黑熊董仔。",
      }),
    },
    {
      icon: <BarChart3 size={26} strokeWidth={1.75} aria-hidden />,
      title: translate({ id: "home.feature.stats.title", message: "進步看得見" }),
      body: translate({
        id: "home.feature.stats.body",
        message: "連續天數、每週訓練天數、月曆、各部位平衡與個人最佳，一點一點累積。",
      }),
    },
    {
      icon: <PersonStanding size={26} strokeWidth={1.75} aria-hidden />,
      title: translate({ id: "home.feature.balance.title", message: "平衡訓練，站得更穩" }),
      body: translate({
        id: "home.feature.balance.body",
        message:
          "從扶著椅子單腳站開始，練到前後腳站、單腳站和腳跟對腳尖走。世界衛生組織建議 65 歲以上的人每週都要練平衡。",
      }),
    },
    {
      icon: <ALargeSmall size={26} strokeWidth={1.75} aria-hidden />,
      title: translate({ id: "home.feature.easy.title", message: "長輩模式" }),
      body: translate({
        id: "home.feature.easy.body",
        message:
          "一鍵把字放大、按鈕加大，動作示範也放慢。第一次打開 App 就能開啟，爸媽自己用也看得清楚。",
      }),
    },
  ];
  return (
    <section id="features" className={`${styles.section} ${styles.sectionTinted}`}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          <Translate id="home.features.title">小小的一步，也是進步</Translate>
        </Heading>
        <div className={styles.featureGrid}>
          {features.map((f) => (
            <div key={f.title} className={styles.feature}>
              <div className={styles.featureIcon}>{f.icon}</div>
              <Heading as="h3">{f.title}</Heading>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Screens(): ReactNode {
  const screens = [
    {
      name: "today",
      caption: translate({ id: "home.screens.today", message: "今日課表" }),
    },
    {
      name: "records_stats",
      caption: translate({ id: "home.screens.stats", message: "訓練統計" }),
    },
    {
      name: "records_calendar",
      caption: translate({ id: "home.screens.calendar", message: "訓練月曆" }),
    },
  ];
  const srcs = [useScreen("today"), useScreen("records_stats"), useScreen("records_calendar")];
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          <Translate id="home.screens.title">練了多少，一目了然</Translate>
        </Heading>
        <div className={styles.screenRow}>
          {screens.map((s, i) => (
            <figure key={s.name} className={styles.screen}>
              <Phone src={srcs[i]} alt={s.caption} />
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Audience(): ReactNode {
  // 依市場優先順序：久坐上班族 → 沒有運動習慣的成年人 → 熟齡族群 → 陪爸媽運動的子女。
  const groups: Feature[] = [
    {
      icon: <Briefcase size={26} strokeWidth={1.75} aria-hidden />,
      title: translate({ id: "home.audience.desk.title", message: "久坐上班族" }),
      body: translate({
        id: "home.audience.desk.body",
        message:
          "5 分鐘、不流汗、辦公室和居家就能做。整天坐著、肩頸僵硬？辦公室模式幾分鐘就做完，久坐提醒在上班時間叫你起來動一動；肩頸體態和伸展技能樹，把姿勢和活動度慢慢找回來。",
      }),
    },
    {
      icon: <Sprout size={26} strokeWidth={1.75} aria-hidden />,
      title: translate({
        id: "home.audience.starter.title",
        message: "想開始運動卻一直沒開始",
      }),
      body: translate({
        id: "home.audience.starter.body",
        message:
          "不用上健身房、不用一次練很久。從做得到的小動作開始，連續兩次達標就解鎖下一階，一點一點養成習慣。",
      }),
    },
    {
      icon: <ALargeSmall size={26} strokeWidth={1.75} aria-hidden />,
      title: translate({ id: "home.audience.mature.title", message: "熟齡族群" }),
      body: translate({
        id: "home.audience.mature.body",
        message:
          "長輩模式字大、按鈕大、示範放慢；平衡技能樹從扶椅單腳站開始，把站穩的能力練回來。",
      }),
    },
    {
      icon: <Users size={26} strokeWidth={1.75} aria-hidden />,
      title: translate({
        id: "home.audience.family.title",
        message: "想陪爸媽運動的子女",
      }),
      body: translate({
        id: "home.audience.family.body",
        message:
          "傳一張動作圖卡給爸媽，邀他們一起練；爸媽練完，也能把今日成果圖卡分享給你。",
      }),
    },
  ];
  return (
    <section className={`${styles.section} ${styles.sectionTinted}`}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          <Translate id="home.audience.title">適合每一個想開始動的人</Translate>
        </Heading>
        <div className={styles.audienceGrid}>
          {groups.map((g) => (
            <div key={g.title} className={styles.feature}>
              <div className={styles.featureIcon}>{g.icon}</div>
              <Heading as="h3">{g.title}</Heading>
              <p>{g.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Characters(): ReactNode {
  const onboarding = useScreen("onboarding");
  const names = [
    translate({ id: "home.characters.human", message: "新人" }),
    translate({ id: "home.characters.cat", message: "貓總監" }),
    translate({ id: "home.characters.bear", message: "熊經理" }),
    translate({ id: "home.characters.shiba", message: "柴犬課長" }),
    translate({ id: "home.characters.rabbit", message: "兔子人資" }),
    translate({ id: "home.characters.formosanBear", message: "黑熊董仔" }),
  ];
  return (
    <section id="characters" className={styles.section}>
      <div className="container">
        <div className={styles.centerIntro}>
          <div className={styles.featureIcon}>
            <PawPrint size={26} strokeWidth={1.75} aria-hidden />
          </div>
          <Heading as="h2">
            <Translate id="home.characters.title">辦公室同事，陪你一起練</Translate>
          </Heading>
          <p>
            <Translate id="home.characters.body">
              新人之外，貓總監、熊經理、柴犬課長、兔子人資，還有胸前掛著白色 V 字的黑熊董仔，都可以當你的示範角色。牠們的身體比例和人一樣，關節角度看得一清二楚；分享到社群或通訊軟體的動作圖卡和 GIF 也會跟著換，傳到公司群組或給家人朋友都更有趣。
            </Translate>
          </p>
        </div>
        <figure className={styles.characters}>
          <img
            src={useBaseUrl("/img/characters.gif")}
            alt={translate({
              id: "home.characters.alt",
              message: "新人、貓總監、熊經理、柴犬課長、兔子人資、黑熊董仔六個示範角色一起做深蹲",
            })}
            loading="lazy"
            width={1260}
            height={280}
          />
          <figcaption className={styles.characterNames}>
            {names.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </figcaption>
        </figure>
        <div className={styles.pickFirst}>
          <Phone
            src={onboarding}
            alt={translate({
              id: "home.characters.onboardingAlt",
              message: "App 新手引導第一頁：長輩模式開關與示範角色選單",
            })}
          />
          <div>
            <Heading as="h3">
              <Translate id="home.characters.pickTitle">一打開 App 就能選</Translate>
            </Heading>
            <p>
              <Translate id="home.characters.pickBody">
                第一次打開 App 的第一頁，就能挑一個陪你練的角色，旁邊還有長輩模式的開關。之後想換，隨時到設定裡改。
              </Translate>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShareCards(): ReactNode {
  return (
    <section className={`${styles.section} ${styles.sectionTinted}`}>
      <div className={`container ${styles.split}`}>
        <div className={styles.splitVisual}>
          <CardCarousel />
        </div>
        <div className={styles.splitText}>
          <div className={styles.featureIcon}>
            <Share2 size={26} strokeWidth={1.75} aria-hidden />
          </div>
          <Heading as="h2">
            <Translate id="home.share.title">分享動作圖卡，邀家人一起練</Translate>
          </Heading>
          <p>
            <Translate id="home.share.body">
              把任何一個動作做成圖卡或會動的 GIF，分享到社群或通訊軟體，傳給家人朋友。對方一看就知道怎麼做、練到哪裡。示範角色換成柴犬課長或黑熊董仔，圖卡也跟著換。
            </Translate>
          </p>
        </div>
      </div>
    </section>
  );
}

function FamilyReport(): ReactNode {
  const { i18n } = useDocusaurusContext();
  const suffix = i18n.currentLocale === "en" ? "en" : "zh";
  const src = useBaseUrl(`/img/report/report_${suffix}.jpg`);
  return (
    <section className={styles.section}>
      <div className={`container ${styles.split} ${styles.splitReverse}`}>
        <div className={styles.splitText}>
          <div className={styles.featureIcon}>
            <HeartHandshake size={26} strokeWidth={1.75} aria-hidden />
          </div>
          <Heading as="h2">
            <Translate id="home.report.title">練完分享給家人朋友</Translate>
          </Heading>
          <p>
            <Translate id="home.report.body">
              每次練完，App 會自動做好一張今日成果圖卡：練了哪些動作、每組做了幾下、這週練了幾天，學會新技能還會特別標出來。按一下「分享」，就能傳給家人朋友，讓他們知道你今天有動。
            </Translate>
          </p>
          <p className={styles.reportNote}>
            <Translate id="home.report.note">
              App 本身不連網，也不會自動傳送。要不要分享、傳給誰，都由你決定。
            </Translate>
          </p>
        </div>
        <div className={styles.splitVisual}>
          <img
            className={styles.cardGif}
            src={src}
            width={720}
            height={900}
            loading="lazy"
            alt={translate({
              id: "home.report.alt",
              message:
                "今日成果圖卡：柴犬課長示範今天的三個動作，寫著練了 3 個動作、12 分鐘、本週練了 3 天，以及剛精通的新技能",
            })}
          />
        </div>
      </div>
    </section>
  );
}

function Privacy(): ReactNode {
  return (
    <section className={`${styles.section} ${styles.sectionTinted}`}>
      <div className={`container ${styles.privacy}`}>
        <div className={styles.featureIcon}>
          <Lock size={26} strokeWidth={1.75} aria-hidden />
        </div>
        <Heading as="h2">
          <Translate id="home.privacy.title">你的紀錄，只存在你的手機</Translate>
        </Heading>
        <p>
          <Translate id="home.privacy.body">
            不用註冊帳號，App 完全不連網，沒有廣告也沒有追蹤。所有訓練紀錄都只存在手機裡，換手機時用備份檔搬過去就好。
          </Translate>
        </p>
      </div>
    </section>
  );
}

function Download(): ReactNode {
  return (
    <section className={`${styles.section} ${styles.download}`}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          <Translate id="home.download.title">今天就踏出第一小步</Translate>
        </Heading>
        <StoreButtons />
        <p className={styles.disclaimer}>
          <Translate id="home.download.disclaimer">
            訓練請量力而為。身體不適、懷孕或有傷病時，請先諮詢醫師或專業人員。
          </Translate>
        </p>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  const homeTitle = siteConfig.customFields?.homeTitle as string;
  const homeDescription = siteConfig.customFields?.homeDescription as string;
  // 導覽列從其他頁連到 /#features、/#download：這兩個錨點是一般 div/section，
  // 要主動登記，建置時的錨點檢查才找得到。
  const brokenLinks = useBrokenLinks();
  brokenLinks.collectAnchor("features");
  brokenLinks.collectAnchor("download");
  brokenLinks.collectAnchor("characters");
  return (
    <Layout description={homeDescription}>
      {/* Layout 的 title 會自動加「| 網站名稱」；首頁用完整的 SEO 標題取代。 */}
      <Head>
        <title>{homeTitle}</title>
        <meta property="og:title" content={homeTitle} />
      </Head>
      <Hero />
      <main>
        <Audience />
        <Characters />
        <Features />
        <Screens />
        <ShareCards />
        <FamilyReport />
        <Privacy />
        <Download />
      </main>
    </Layout>
  );
}
