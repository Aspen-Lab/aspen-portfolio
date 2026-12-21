"use client";

import { useId, useState, type ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { mailto } from "@/lib/contact";
import { ContactChannels } from "./ContactChannels";
import styles from "./ContactNote.module.css";

const topics = [
  {
    key: "project",
    label: { en: "Project", cn: "项目合作" },
    subject: { en: "Project inquiry — Aspen", cn: "项目合作｜Aspen" },
    invitation: { en: "What are you building, and where could I help?", cn: ["你在做什么样的项目？", "希望我参与哪一部分？"] },
  },
  {
    key: "role",
    label: { en: "Opportunity", cn: "工作机会" },
    subject: { en: "Role opportunity — Aspen", cn: "工作机会｜Aspen" },
    invitation: { en: "Tell me about the role, the team and the problem you’re working on.", cn: ["你们的团队在做什么？", "这个岗位主要负责什么？"] },
  },
  {
    key: "hello",
    label: { en: "Just hello", cn: "打个招呼" },
    subject: { en: "Hello, Aspen", cn: "你好，Aspen" },
    invitation: { en: "What’s caught your interest lately? I’d love to hear about it.", cn: ["最近有什么新发现？", "我很想听你聊聊。"] },
  },
] as const;

export function ContactNote({ cn, children }: { cn: boolean; children: ReactNode }) {
  const id = useId();
  const [topic, setTopic] = useState(0);
  const locale = cn ? "cn" : "en";
  const subject = topics[topic].subject[locale];

  return (
    <>
      <div>
        {children}
        <ContactChannels cn={cn} subject={subject} />
      </div>

      <section className={styles.note} aria-labelledby={id}>
        <h2 id={id} className={styles.heading}>{cn ? "想聊什么？" : "What’s on your mind?"}</h2>
        <div className={styles.topics} role="group" aria-labelledby={id}>
          {topics.map((item, index) => (
            <button
              key={item.key}
              type="button"
              className="tab-line"
              aria-pressed={topic === index}
              aria-controls={id + "-invitation"}
              onClick={() => setTopic(index)}
            >
              {item.label[locale]}
            </button>
          ))}
        </div>
        <p className={styles.invitation} id={id + "-invitation"} aria-live="polite" aria-atomic="true">
          {topics.map((item, index) => (
            <span key={item.key} aria-hidden={topic !== index}>
              {cn ? item.invitation.cn.map((sentence) => <span key={sentence}>{sentence}</span>) : item.invitation.en}
            </span>
          ))}
        </p>
        <a className={`action-primary ${styles.write}`} href={mailto(subject)}>
          {cn ? "写封邮件" : "Write an email"}
          <Icon name="arrow-up-right" />
          <span className="sr-only">{cn ? "（在邮件应用中打开）" : " (opens in your email app)"}</span>
        </a>
      </section>
    </>
  );
}
