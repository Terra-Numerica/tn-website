import ReactMarkdown, { type Components } from "react-markdown";

/**
 * Headings are shifted one level down: the page already has its own `<h1>`, so a
 * `#` of the text becomes an `<h2>` (the portal never goes deeper than `###`).
 */
const components: Components = {
  h1: ({ children }) => <h2>{children}</h2>,
  h2: ({ children }) => <h3>{children}</h3>,
  h3: ({ children }) => <h4>{children}</h4>,
};

/**
 * Text written in the portal (a CommonMark subset: no HTML, no link, no image).
 * React elements are built from it, nothing is injected as HTML; any raw HTML
 * that got through would be dropped.
 */
export function Markdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={className}>
      <ReactMarkdown skipHtml components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
