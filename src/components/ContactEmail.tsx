import type { ReactNode } from "react";
import Translate from "@docusaurus/Translate";
import { CONTACT_EMAIL } from "@site/src/data/product";

/** 聯絡信箱；src/data/product.ts 還沒填時顯示準備中。 */
export default function ContactEmail(): ReactNode {
  if (!CONTACT_EMAIL) {
    return (
      <Translate id="contact.pending">（聯絡信箱準備中）</Translate>
    );
  }
  return <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
}
