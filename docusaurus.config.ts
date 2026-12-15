import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

// 網站標題與標語不在翻譯檔的範圍內，依建置中的語系挑選。
// Docusaurus 建置每個語系時會設定 DOCUSAURUS_CURRENT_LOCALE。
// homeTitle／homeDescription 是首頁的 SEO 標題與描述，不加網站名稱後綴。
const SITE_META: Record<
  string,
  { title: string; tagline: string; homeTitle: string; homeDescription: string }
> = {
  "zh-TW": {
    title: "TinyDoer 日日微動",
    tagline: "每天 5 分鐘的居家和辦公室微運動",
    homeTitle: "日日微動 TinyDoer｜每天 5 分鐘居家與辦公室微運動",
    homeDescription:
      "TinyDoer 日日微動，每天 5 分鐘、不流汗的居家和辦公室微運動。提供徒手與彈力繩訓練，從一個小動作開始，循序漸進建立肌力、活動力與運動習慣，也有適合熟齡的簡單模式。",
  },
  en: {
    title: "TinyDoer",
    tagline: "5-minute micro-workouts at home and at work, one tiny move at a time",
    homeTitle: "TinyDoer | 5-minute micro-workouts at home and at work",
    homeDescription:
      "TinyDoer: 5-minute, no-sweat micro-workouts for home and the office, with bodyweight and resistance band training. Start with one tiny move and build strength, mobility and an exercise habit, with an easy mode for older adults.",
  },
};
const currentLocale = process.env.DOCUSAURUS_CURRENT_LOCALE ?? "zh-TW";
const siteMeta = SITE_META[currentLocale] ?? SITE_META["zh-TW"];

const config: Config = {
  title: siteMeta.title,
  tagline: siteMeta.tagline,
  customFields: {
    homeTitle: siteMeta.homeTitle,
    homeDescription: siteMeta.homeDescription,
  },
  // 網站圖示寫在 headTags：48×48 的 /favicon.ico 排第一（Google 搜尋結果要
  // ≥ 48×48），SVG 版其次。都由 `npm run icons` 產生。不用 Docusaurus 的
  // `favicon` 選項，因為它不能加 sizes／type。

  future: {
    v4: true,
  },

  url: "https://www.tinydoer.com",
  baseUrl: "/",
  trailingSlash: false,

  onBrokenLinks: "throw",

  headTags: [
    {
      tagName: "link",
      attributes: {
        rel: "icon",
        href: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
    },
    {
      tagName: "link",
      attributes: { rel: "icon", type: "image/svg+xml", href: "/img/favicon.svg" },
    },
    {
      tagName: "link",
      attributes: { rel: "apple-touch-icon", href: "/img/apple-touch-icon.png" },
    },
    {
      tagName: "meta",
      attributes: { name: "theme-color", content: "#2E9D8F" },
    },
  ],

  // 預設語系 zh-TW 走根路徑 /，英文在 /en/ 底下。
  // 翻譯檔在 i18n/en/（導覽列、頁尾也在裡面），新增 <Translate> 字串或導覽
  // 項目後跑 `npm run write-translations`，再把新的英文填進去。
  i18n: {
    defaultLocale: "zh-TW",
    locales: ["zh-TW", "en"],
    localeConfigs: {
      "zh-TW": { label: "繁體中文", htmlLang: "zh-TW" },
      en: { label: "English", htmlLang: "en" },
    },
  },

  presets: [
    [
      "@docusaurus/preset-classic",
      {
        docs: false,
        // 文章：從徒手與彈力繩訓練出發，延伸到久坐、體態、習慣等健康主題。
        // 英文版在 i18n/en/docusaurus-plugin-content-blog/，同檔名。
        blog: {
          routeBasePath: "/blog",
          blogTitle: "文章",
          blogDescription: "徒手與彈力繩訓練、習慣養成與日常健康。",
          blogSidebarTitle: "所有文章",
          showReadingTime: true,
          blogSidebarCount: "ALL",
          postsPerPage: 10,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          editUrl: undefined,
          onInlineTags: "throw",
          onInlineAuthors: "throw",
          onUntruncatedBlogPosts: "throw",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: "img/social-card.png",
    colorMode: {
      defaultMode: "light",
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: "TinyDoer",
      logo: {
        alt: "TinyDoer 日日微動",
        src: "img/logo.svg",
      },
      items: [
        { to: "/#features", label: "功能", position: "left" },
        { to: "/blog", label: "文章", position: "left" },
        { type: "localeDropdown", position: "right" },
        {
          to: "/#download",
          label: "下載 App",
          position: "right",
          className: "navbar__download-cta",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "產品",
          items: [
            { label: "功能", to: "/#features" },
            { label: "下載 App", to: "/#download" },
          ],
        },
        {
          title: "內容",
          items: [{ label: "文章", to: "/blog" }],
        },
        {
          title: "說明",
          items: [
            { label: "支援與常見問題", to: "/support" },
            { label: "隱私權政策", to: "/privacy" },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} ${siteMeta.title}. Built with ❤️ by <a href="https://www.kdchang.com">KD Chang</a> in Taiwan.`,
    },
    prism: {
      theme: prismThemes.github,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
