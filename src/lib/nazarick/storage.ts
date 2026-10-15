import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

const ROOT = path.join(process.cwd(), "storage", "nazarick");

export async function savePrivateFile(key: string, bytes: Uint8Array): Promise<string> {
  const safe = key.replace(/\.\./g, "").replace(/^\/+/, "");
  const full = path.join(ROOT, safe);
  await mkdir(path.dirname(full), { recursive: true });
  await writeFile(full, bytes);
  return safe;
}

export async function readPrivateFile(key: string): Promise<Uint8Array> {
  const safe = key.replace(/\.\./g, "").replace(/^\/+/, "");
  const full = path.join(ROOT, safe);
  if (!full.startsWith(ROOT)) throw new Error("Invalid storage key");
  const data = await readFile(full);
  return new Uint8Array(data);
}

export function privateRoot(): string {
  return ROOT;
}
