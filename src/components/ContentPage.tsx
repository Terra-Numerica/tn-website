import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import type { ContentPageData } from "@/content/pages";
import effects from "@/styles/effects.module.css";
import styles from "./ContentPage.module.css";

export const contentMetadata = ({ title, intro }: ContentPageData): Metadata => ({ title, description: intro });

/** Text with its links, written [text](address). */
function withLinks(text: string) {
  // The captures of the split alternate: text, link label, address, text…
  const parts = text.split(/\[([^\]]+)\]\(([^)\s]+)\)/);
  return parts.map((part, i) => {
    if (i % 3 === 2) return null;
    if (i % 3 === 0) return part;
    const href = parts[i + 1];
    if (href.startsWith("/")) {
      return <Link key={i} className={effects.accentLink} href={href}>{part}</Link>;
    }
    const newTab = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return <a key={i} className={effects.accentLink} href={href} {...newTab}>{part}</a>;
  });
}

/** A page of text: header with its main links, sections, then its video. */
export function ContentPage({ eyebrow, title, intro, actions, video, sections }: ContentPageData) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={intro}>
        {actions?.map((action, i) => (
          // A file of the site is not a page: plain link, in a new tab.
          <Button key={action.href} href={action.href} variant={i ? "secondary" : "primary"} external={action.href.endsWith(".pdf") || undefined}>
            {action.label}
          </Button>
        ))}
      </PageHero>

      <Section>
        <div className={styles.text}>
          {sections.map((section, i) => (
            <section key={i} className={styles.section}>
              {section.title && <h2 className={styles.title}>{section.title}</h2>}
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{withLinks(paragraph)}</p>)}
              {section.items && (
                <ul className={styles.list}>
                  {section.items.map((item) => <li key={item}>{withLinks(item)}</li>)}
                </ul>
              )}
              {section.images && (
                <div className={styles.images}>
                  {section.images.map((image) => (
                    // Opens full size: the text of a poster is unreadable in a thumbnail.
                    <a key={image.src} href={image.src} target="_blank" rel="noopener noreferrer">
                      {/* Sizes unknown, and a static export does not optimise images. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={image.src} alt={image.alt} loading="lazy" />
                    </a>
                  ))}
                </div>
              )}
              {section.videos?.map((v) => <YouTubeLite key={v.id} id={v.id} title={v.title} />)}
            </section>
          ))}
        </div>
        {video && (
          <div className={styles.video}>
            <YouTubeLite id={video.id} title={video.title} />
          </div>
        )}
      </Section>
    </>
  );
}
