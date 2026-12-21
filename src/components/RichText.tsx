import { Icon } from "@/components/Icon";
import type { ReactNode } from "react";

/**
 * Tiny inline markdown parser for case-study prose.
 * Supports: **bold**, *italic*, `code`, [label](url)
 * Renders to React nodes. Not a full markdown parser — keep usage simple.
 */

const TOKEN = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

/* Bold and italic parse their contents again, so **`/cmd`** renders a
   bold code chip instead of printing the backticks. */
function parse(input: string): ReactNode[] {
  const out: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;
  // A fresh regex per call: the shared /g one keeps lastIndex, and the
  // nested calls above would clobber the outer loop's position.
  const re = new RegExp(TOKEN.source, "g");
  let m: RegExpExecArray | null;
  while ((m = re.exec(input)) !== null) {
    if (m.index > lastIndex) {
      out.push(input.slice(lastIndex, m.index));
    }
    const tok = m[0];
    if (tok.startsWith("**")) {
      out.push(
        <strong key={key++} className="font-bold text-ink">
          {parse(tok.slice(2, -2))}
        </strong>,
      );
    } else if (tok.startsWith("*")) {
      out.push(
        <em key={key++} className="italic">
          {parse(tok.slice(1, -1))}
        </em>,
      );
    } else if (tok.startsWith("`")) {
      out.push(
        <code
          key={key++}
          className="font-mono text-[length:var(--type-detail)] px-1.5 py-0.5 rounded-(--aspen-radius-small) bg-well text-ink whitespace-nowrap"
        >
          {tok.slice(1, -1)}
        </code>,
      );
    } else if (tok.startsWith("[")) {
      const inner = /\[([^\]]+)\]\(([^)]+)\)/.exec(tok);
      if (inner) {
        const label = inner[1];
        const href = inner[2];
        const external = /^https?:/.test(href);
        out.push(
          <a
            key={key++}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            className="text-action text-ink [--link-decoration:var(--color-soft)] [--arrow-rest:var(--color-mute)]"
          >
            {label}
            {external && (
              <Icon name="arrow-up-right" className="ml-0.5 inline-block align-middle" />
            )}
          </a>,
        );
      } else {
        out.push(tok);
      }
    }
    lastIndex = re.lastIndex;
  }
  if (lastIndex < input.length) {
    out.push(input.slice(lastIndex));
  }
  return out;
}

type Props = {
  children: string;
  /** Optional className applied to the wrapping <p>. */
  className?: string;
  /** Render as <span> instead of <p> when used inline. */
  as?: "p" | "span";
};

export function RichText({ children, className, as = "p" }: Props) {
  const nodes = parse(children);
  if (as === "span") {
    return <span className={className}>{nodes}</span>;
  }
  return <p className={className}>{nodes}</p>;
}
