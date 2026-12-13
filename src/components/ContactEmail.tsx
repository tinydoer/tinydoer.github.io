import { useEffect, useState, type ReactNode } from "react";
import Translate from "@docusaurus/Translate";
import { CONTACT_EMAIL } from "@site/src/data/product";

/**
 * 「歡迎來信」連結：點了打開郵件 App，頁面上不寫出信箱。
 *
 * mailto 等瀏覽器載入後才補上，靜態 HTML 裡沒有信箱，爬蟲比較抓不到。
 */
export default function ContactEmail({
  children,
}: {
  children?: ReactNode;
}): ReactNode {
  const [href, setHref] = useState<string>();
  useEffect(() => setHref(`mailto:${CONTACT_EMAIL}?subject=TinyDoer`), []);
  if (!CONTACT_EMAIL) {
    return (
      <Translate id="contact.pending">（聯絡信箱準備中）</Translate>
    );
  }
  return (
    <a href={href} rel="nofollow">
      {children ?? <Translate id="contact.link">歡迎來信</Translate>}
    </a>
  );
}
