import { NETHERFIEND_EPUB, NETHERFIEND_PDF } from "@/config/storefront";

export function BookDownloads() {
  return (
    <div className="ls-actions">
      <a className="ls-btn" href={NETHERFIEND_EPUB}>
        Download the EPUB
      </a>
      <a className="ls-btn ls-btn-ghost" href={NETHERFIEND_PDF}>
        Download the PDF
      </a>
    </div>
  );
}
