import { useEffect, useState, type ReactNode } from "react";
import clsx from "clsx";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { translate } from "@docusaurus/Translate";

import styles from "./styles.module.css";

/** 跟 App 底部的四個分頁同順序；截圖在 static/img/screens/<shot>_<zh|en>.jpg。 */
const TABS = [
  { shot: "today", id: "today" },
  { shot: "learn", id: "learn" },
  { shot: "records_stats", id: "records" },
  { shot: "settings", id: "settings" },
] as const;

/** 每張停留的時間。 */
const INTERVAL_MS = 3500;

/**
 * 首頁右側的手機示範：自動輪播 App 的四個分頁。點手機底部的分頁列或下方的
 * 按鈕可以直接切換，點過之後就停止自動輪播，讓訪客自己看。
 * 系統設定「減少動態效果」時不自動輪播。
 */
export default function HeroDemo(): ReactNode {
  const { i18n } = useDocusaurusContext();
  const suffix = i18n.currentLocale === "en" ? "en" : "zh";
  const base = useBaseUrl("/img/screens/");
  const [index, setIndex] = useState(1); // 先秀「學習」：技能樹最能代表這個 App
  const [auto, setAuto] = useState(true);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!auto || hovering) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % TABS.length),
      INTERVAL_MS,
    );
    return () => window.clearInterval(timer);
  }, [auto, hovering]);

  const select = (i: number) => {
    setIndex(i);
    setAuto(false);
  };

  // 翻譯 id 要寫死，`npm run write-translations` 才抓得到。
  const labels = [
    translate({ id: "home.demo.tab.today", message: "今日" }),
    translate({ id: "home.demo.tab.learn", message: "學習" }),
    translate({ id: "home.demo.tab.records", message: "紀錄" }),
    translate({ id: "home.demo.tab.settings", message: "設定" }),
  ];

  return (
    <div
      className={styles.demo}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className={styles.phone}>
        <div className={styles.screen}>
          {TABS.map((t, i) => (
            <img
              key={t.shot}
              src={`${base}${t.shot}_${suffix}.jpg`}
              alt={i === index ? labels[i] : ""}
              aria-hidden={i !== index}
              className={clsx(styles.shot, i === index && styles.shotActive)}
              loading={i === 1 ? "eager" : "lazy"}
              width={461}
              height={1000}
            />
          ))}
          {/* 疊在截圖的分頁列上：點手機裡的「今日／學習…」就像在用 App。 */}
          <div className={styles.hotspots}>
            {TABS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                tabIndex={-1}
                aria-hidden
                className={styles.hotspot}
                onClick={() => select(i)}
              />
            ))}
          </div>
        </div>
      </div>

      <div
        className={styles.tabs}
        role="tablist"
        aria-label={translate({
          id: "home.demo.tablist",
          message: "App 畫面",
        })}
      >
        {TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={clsx(styles.tab, i === index && styles.tabActive)}
            onClick={() => select(i)}
          >
            {labels[i]}
            {i === index && auto && !hovering && (
              <span
                key={index}
                className={styles.progress}
                style={{ animationDuration: `${INTERVAL_MS}ms` }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
