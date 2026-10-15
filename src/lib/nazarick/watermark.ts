import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import JSZip from "jszip";
import { maskEmail } from "./crypto";

export function watermarkLine(input: {
  email: string;
  date?: string;
  shortId: string;
  prefix?: string;
}): string {
  const date = input.date ?? new Date().toISOString().slice(0, 10);
  const prefix = input.prefix ? `${input.prefix} ` : "";
  return `${prefix}Prepared for ${maskEmail(input.email)} · ${date} · ID ${input.shortId}`;
}

export async function watermarkPdf(bytes: Uint8Array, footer: string, grantId: string): Promise<Uint8Array> {
  const doc = await PDFDocument.load(bytes);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  for (const page of doc.getPages()) {
    page.drawText(footer.slice(0, 180), {
      x: 36,
      y: 22,
      size: 7,
      font,
      color: rgb(0.4, 0.4, 0.4),
    });
  }
  doc.setTitle(doc.getTitle() || "Reader copy");
  doc.setSubject(`grant:${grantId}`);
  doc.setKeywords([`grant:${grantId}`]);
  return doc.save();
}

export async function textToPdf(text: string, title: string): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.TimesRoman);
  const lines = text.replace(/\r/g, "").split("\n");
  let page = doc.addPage([612, 792]);
  let y = 740;
  page.drawText(title.slice(0, 80), { x: 54, y, size: 16, font });
  y -= 32;
  for (const line of lines) {
    const chunks = line.match(/.{1,90}/g) ?? [""];
    for (const chunk of chunks) {
      if (y < 54) {
        page = doc.addPage([612, 792]);
        y = 740;
      }
      page.drawText(chunk, { x: 54, y, size: 11, font });
      y -= 16;
    }
  }
  doc.setTitle(title);
  return doc.save();
}

export function injectEpubMarkup(xhtml: string, footer: string, grantId: string): string {
  const paragraph = `<p class="bf-wm">${escapeXml(footer)}</p>`;
  const withCss = xhtml.includes("</head>")
    ? xhtml.replace("</head>", `<style>.bf-wm{font-size:9px;color:#777}</style></head>`)
    : xhtml;
  if (withCss.includes("</body>")) return withCss.replace("</body>", `${paragraph}</body>`);
  return `${withCss}${paragraph}`;
}

export function injectOpf(opf: string, grantId: string): string {
  const meta = `<meta property="bf:grant" content="${escapeXml(grantId)}"/>`;
  if (opf.includes("</metadata>")) return opf.replace("</metadata>", `${meta}</metadata>`);
  return opf;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function watermarkEpub(bytes: Uint8Array, footer: string, grantId: string): Promise<Uint8Array> {
  const zip = await JSZip.loadAsync(bytes);
  const replacements: { name: string; data: string }[] = [];
  zip.forEach((name, file) => {
    if (file.dir) return;
    if (name.endsWith(".xhtml") || name.endsWith(".html") || name.endsWith(".htm")) {
      replacements.push({ name, data: "" });
    }
  });
  for (const item of replacements) {
    const file = zip.file(item.name);
    if (!file) continue;
    const xml = await file.async("string");
    zip.file(item.name, injectEpubMarkup(xml, footer, grantId));
  }
  const opfName = Object.keys(zip.files).find((name) => name.endsWith(".opf"));
  if (opfName) {
    const opf = await zip.file(opfName)!.async("string");
    zip.file(opfName, injectOpf(opf, grantId));
  }
  const mimetype = zip.file("mimetype");
  const mimeData = mimetype ? await mimetype.async("uint8array") : new TextEncoder().encode("application/epub+zip");
  zip.remove("mimetype");
  return zip.generateAsync({
    type: "uint8array",
    compression: "DEFLATE",
    compressionOptions: { level: 9 },
  }).then(async (body) => {
    const packed = new JSZip();
    packed.file("mimetype", mimeData, { compression: "STORE" });
    const inner = await JSZip.loadAsync(body);
    const names = Object.keys(inner.files).filter((name) => name !== "mimetype");
    for (const name of names) {
      const file = inner.file(name);
      if (!file) continue;
      packed.file(name, await file.async("uint8array"));
    }
    return packed.generateAsync({ type: "uint8array" });
  });
}
