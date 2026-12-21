import type { Metadata } from "next";
import { ContactNote } from "@/components/contact/ContactNote";
import type { Locale } from "@/i18n/routing";
import { pageMeta } from "@/lib/seo";
import styles from "./contact.module.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const cn = locale === "cn";
  return pageMeta(locale, "/contact", {
    title: cn ? "联系 — Aspen W." : "Contact — Aspen W.",
    description: cn
      ? "联系 Aspen W.，Axel 创始设计工程师。聊聊产品设计、前端开发、品牌，或一个值得实现的想法。"
      : "Get in touch with Aspen W., Founding Design Engineer at Axel. Let's talk product, frontend, brand, or an idea worth building.",
  });
}

export default async function Contact({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const cn = locale === "cn";

  return (
    <article id="contact" className={`container-fluid ${styles.page}`} aria-labelledby="contact-title">
      <ContactNote cn={cn}>
        <h1 id="contact-title" className="type-display">
          {cn ? "聊聊吧。" : "Let’s talk."}
        </h1>
        <p className={styles.intro}>
          {cn
            ? <>我是 Aspen W.，<span>Axel 的创始设计工程师。</span><span>现居华盛顿州贝尔维尤。</span></>
            : "I’m Aspen W., founding design engineer at Axel, based in Bellevue, Washington."}
        </p>
      </ContactNote>
    </article>
  );
}
