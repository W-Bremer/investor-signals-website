/**
 * Renders a block of designed page markup (see src/content/, generated from
 * the design canvas by port.py). The markup is our own, written at build time.
 */
export function RawHtml({ html, className = "" }: { html: string; className?: string }) {
  return <div className={`ns ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
