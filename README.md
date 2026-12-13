# TinyDoer 官網

TinyDoer 微小實踐的官方網站，以 Docusaurus 建置，部署於 https://www.tinydoer.com
（GitHub Pages）。

```bash
npm install
npm start          # 本機開發（繁中）
npm run start:en   # 本機開發（英文；開發模式一次只能跑一個語系）
npm run build      # 產生靜態檔到 build/
npm run serve      # 預覽 build/
```

## 頁面

| 路徑 | 檔案 | 英文版 |
| --- | --- | --- |
| `/` | `src/pages/index.tsx` | 字串在 `i18n/en/code.json` |
| `/privacy` | `src/pages/privacy.mdx` | `i18n/en/docusaurus-plugin-content-pages/privacy.mdx` |
| `/support` | `src/pages/support.mdx` | `i18n/en/docusaurus-plugin-content-pages/support.mdx` |

App Store Connect 與 Play Console 的隱私權政策網址填 `https://www.tinydoer.com/privacy`
（英文 `/en/privacy`），支援網址填 `https://www.tinydoer.com/support`。

## 要同步更新的地方

- `src/data/product.ts`：商店連結（上架後填）、聯絡信箱、技能數量。
- 隱私權政策：App 加了網路、分析或新權限時要改，並同步
  `tinydoer-mobile/docs/store-release/privacy.md`。
- App 截圖 `static/img/screens/`：從 tinydoer-mobile 跑 `make preview-screens`
  與 `make preview-screens LOCALE=en`，把 `build/screens/{today,learn,records_stats,records_calendar}_{zh,en}.png`
  轉成 1000px 高的 JPEG 放進來。
- 分享圖卡輪播 `static/img/cards/<角色>_<zh|en>.gif`：tinydoer-mobile 的 `make website-cards`。
- 四角色深蹲 `static/img/characters.gif`、文章圖片 `static/img/blog/`：tinydoer-mobile 的 `make blog-images`。
- 圖示：`static/img/app-icon.svg` 與 `logo.svg` 跟 `tinydoer-mobile/assets/brand/`
  同一份；改了之後跑 `npm run icons` 重新產生 favicon.ico（48×48）、
  favicon.svg、apple-touch-icon.png、social-card.png。
- 新增 `<Translate>` 字串或導覽列項目後跑 `npm run write-translations`，
  再到 `i18n/en/` 填英文。

## 部署

push 到 `main`，`.github/workflows/deploy.yml` 會建置並部署到 GitHub Pages。

第一次設定：

1. GitHub 建立 repo（例如 `tinydoer.github.io`，個人帳號或組織都可以），push 這個資料夾。
2. repo 的 Settings → Pages → Build and deployment → Source 選 **GitHub Actions**。
3. Settings → Pages → Custom domain 填 `www.tinydoer.com`（`static/CNAME` 已經有），
   等 DNS 檢查通過後勾 **Enforce HTTPS**。
4. 網域商的 DNS：
   - `www` 加 CNAME 指向 `<你的 GitHub 帳號或組織>.github.io`
   - 根網域 `tinydoer.com` 加 4 筆 A 記錄，讓沒打 www 的人也會被導到 www：
     `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`
5. 建議在 GitHub 帳號的 Settings → Pages 驗證 `tinydoer.com` 網域，避免被別人的 repo 搶用。

## 注意

- `package.json` 的 `overrides` 把 webpack 固定在 5.103.0：5.104 之後的
  ProgressPlugin 選項檢查會讓 Docusaurus 3.9 的建置失敗（Invalid options object）。
  升級 Docusaurus 後可以試著拿掉。
- 網站沒有 Cookie、分析或廣告工具；要加的話隱私權政策第 6 節要跟著改。
