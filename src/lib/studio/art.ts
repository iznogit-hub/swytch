import fs from "fs";
import path from "path";

export interface ArtFile {
  src: string;
  group: string;
  name: string;
}

const EXT = /\.(jpe?g|png|webp|gif)$/i;

/** Every raster image shipped under public/. */
export function listPublicArt(): ArtFile[] {
  const root = path.join(process.cwd(), "public");
  const out: ArtFile[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (!EXT.test(entry.name)) continue;
      const src = `/${path.relative(root, full).split(path.sep).join("/")}`;
      const group = path.posix.dirname(src).replace(/^\//, "") || "root";
      out.push({ src, group, name: entry.name });
    }
  };
  if (fs.existsSync(root)) walk(root);
  return out.sort((a, b) => a.src.localeCompare(b.src));
}
