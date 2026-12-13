import { useEffect, useState, type ReactNode } from "react";
import clsx from "clsx";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { translate } from "@docusaurus/Translate";
import { ChevronLeft, ChevronRight } from "lucide-react";

import styles from "./styles.module.css";

/**
 * 每個角色一張圖卡，各示範一棵技能樹。GIF 由 tinydoer-mobile 的
 * `make website-cards` 產生：static/img/cards/<character>_<zh|en>.gif。
 */
const CARDS = [
  {
    character: "human",
    name: translate({ id: "home.share.card.human", message: "新人" }),
  },
  {
    character: "cat",
    name: translate({ id: "home.share.card.cat", message: "貓總監" }),
  },
  {
    character: "bear",
    name: translate({ id: "home.share.card.bear", message: "熊經理" }),
  },
  {
    character: "shiba",
    name: translate({ id: "home.share.card.shiba", message: "柴犬課長" }),
  },
  {
    character: "rabbit",
    name: translate({ id: "home.share.card.rabbit", message: "兔子人資" }),
  },
  {
    character: "formosanBear",
    name: translate({ id: "home.share.card.formosanBear", message: "黑熊董仔" }),
  },
] as const;

/** 每張停留的時間：GIF 大約播完兩輪。 */
const INTERVAL_MS = 5000;

/**
 * 分享圖卡輪播：左右箭頭或下方的角色按鈕切換；自動播放，滑鼠移上去或
 * 鍵盤聚焦時暫停，使用者自己切換過就不再自動播放。「減少動態效果」時不自動播放。
 * 只載入看過的和下一張，避免一次下載全部 GIF。
 */
export default function CardCarousel(): ReactNode {
  const { i18n } = useDocusaurusContext();
  const lang = i18n.currentLocale === "en" ? "en" : "zh";
  const base = useBaseUrl("/img/cards/");
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0, 1]));

  useEffect(() => {
    setLoaded((prev) =>
      prev.has(index) && prev.has((index + 1) % CARDS.length)
        ? prev
        : new Set([...prev, index, (index + 1) % CARDS.length]),
    );
  }, [index]);

  useEffect(() => {
    if (!auto || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % CARDS.length),
      INTERVAL_MS,
    );
    return () => window.clearInterval(timer);
  }, [auto, paused]);

  const go = (i: number) => {
    setAuto(false);
    setIndex((i + CARDS.length) % CARDS.length);
  };

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription={translate({
        id: "home.share.carousel",
        message: "圖卡輪播",
      })}
      aria-label={translate({
        id: "home.share.carouselLabel",
        message: "不同角色的動作分享圖卡",
      })}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className={styles.stage}>
        {CARDS.map((c, i) => (
          <div
            key={c.character}
            className={clsx(styles.slide, i === index && styles.active)}
            aria-hidden={i !== index}
          >
            {loaded.has(i) && (
              <img
                src={`${base}${c.character}_${lang}.gif`}
                alt={translate(
                  {
                    id: "home.share.card.alt",
                    message: "{name}示範動作的動畫分享圖卡",
                  },
                  { name: c.name },
                )}
                width={720}
                height={720}
              />
            )}
          </div>
        ))}
        <button
          type="button"
          className={clsx(styles.arrow, styles.prev)}
          onClick={() => go(index - 1)}
          aria-label={translate({ id: "home.share.prev", message: "上一張" })}
        >
          <ChevronLeft size={22} aria-hidden />
        </button>
        <button
          type="button"
          className={clsx(styles.arrow, styles.next)}
          onClick={() => go(index + 1)}
          aria-label={translate({ id: "home.share.next", message: "下一張" })}
        >
          <ChevronRight size={22} aria-hidden />
        </button>
      </div>
      <div className={styles.picker}>
        {CARDS.map((c, i) => (
          <button
            key={c.character}
            type="button"
            className={clsx(styles.chip, i === index && styles.chipActive)}
            aria-current={i === index}
            onClick={() => go(i)}
          >
            {c.name}
            {i === index && auto && !paused && (
              <span
                key={index}
                className={styles.progress}
                style={{ animationDuration: `${INTERVAL_MS}ms` }}
                aria-hidden
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
