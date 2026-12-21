"use client";

import { useId, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import shared from "./Workshop.module.css";
import styles from "./PhotoReel.module.css";

export type Frame = {
  src: string;
  alt: string;
  w: number;
  h: number;
  caption?: string;
};

type Album = { key: string; label: string; frames: Frame[] };

export function PhotoReel({ cn, albums }: { cn: boolean; albums: Album[] }) {
  const id = useId();
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const viewer = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const album = albums?.[active];
  if (!album) return null;
  const { label, frames } = album;
  const photo = open === null ? null : frames[open];

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === "ArrowRight") next = (index + 1) % albums.length;
    else if (event.key === "ArrowLeft") next = (index + albums.length - 1) % albums.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = albums.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  function step(direction: number) {
    setOpen(index => index === null ? null : (index + direction + frames.length) % frames.length);
  }

  function swipe(event: TouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.touches.length) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > Math.max(48, Math.abs(dy))) step(dx < 0 ? 1 : -1);
  }

  return (
    <>
      <div role="tablist" aria-label={cn ? "生活相册" : "Photo albums"} className={`${shared.tabs} ${styles.albums}`}>
        {albums.map((album, index) => (
          <button
            key={album.key}
            type="button"
            role="tab"
            className={`tab-line ${shared.tab}`}
            id={`${id}-tab-${index}`}
            aria-selected={index === active}
            aria-controls={id}
            tabIndex={index === active ? 0 : -1}
            ref={tab => { tabs.current[index] = tab; }}
            onClick={() => setActive(index)}
            onKeyDown={event => navigate(event, index)}
          >
            {album.label}
          </button>
        ))}
      </div>

      <div key={album.key} id={id} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className={styles.wall}>
        {frames.map((frame, index) => (
          <figure key={frame.src} className={styles.frame}>
            <button
              type="button"
              className={styles.thumbnail}
              aria-haspopup="dialog"
              aria-label={`${cn ? "放大查看" : "Enlarge"} · ${frame.caption || frame.alt}`}
              onClick={event => {
                event.currentTarget.focus({ preventScroll: true });
                setOpen(index);
                viewer.current?.showModal();
              }}
            >
              <Image
                src={frame.src}
                alt={frame.alt}
                width={frame.w}
                height={frame.h}
                sizes="(min-width: 1280px) 278px, (min-width: 1024px) 23vw, (min-width: 640px) 30vw, 46vw"
              />
            </button>
            {frame.caption && <figcaption>{frame.caption}</figcaption>}
          </figure>
        ))}
      </div>

      <dialog
        ref={viewer}
        className={styles.viewer}
        aria-label={label}
        onClose={() => setOpen(null)}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={event => {
          if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
          event.preventDefault();
          step(event.key === "ArrowRight" ? 1 : -1);
        }}
      >
        <div className={styles.controls}>
          <button type="button" className="action-icon" aria-label={cn ? "关闭" : "Close"} onClick={() => viewer.current?.close()}>
            <Icon name="x" size="control" />
          </button>
          <p aria-live="polite" aria-atomic="true">
            {label}
            {open !== null && <span>{open + 1} / {frames.length}</span>}
          </p>
          <button type="button" className="action-icon" aria-label={cn ? "上一张" : "Previous"} onClick={() => step(-1)}>
            <Icon name="chevron-left" size="control" />
          </button>
          <button type="button" className="action-icon" aria-label={cn ? "下一张" : "Next"} onClick={() => step(1)}>
            <Icon name="chevron-right" size="control" />
          </button>
        </div>
        {photo && (
          <figure
            onTouchStart={event => {
              const touch = event.touches[0];
              touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
            }}
            onTouchEnd={swipe}
          >
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              width={photo.w}
              height={photo.h}
              sizes="(min-width: 1280px) 1240px, 95vw"
              loading="eager"
            />
            {photo.caption && <figcaption>{photo.caption}</figcaption>}
          </figure>
        )}
      </dialog>
    </>
  );
}
