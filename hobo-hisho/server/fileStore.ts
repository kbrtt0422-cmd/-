import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export const DATA_ROOT = path.resolve(process.cwd(), "data");

export interface MarkdownDoc {
  id: string;
  filePath: string;
  data: Record<string, any>;
  content: string;
}

function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

export function dataDir(...segments: string[]): string {
  const dir = path.join(DATA_ROOT, ...segments);
  ensureDir(dir);
  return dir;
}

export function readMarkdownDir(dir: string): MarkdownDoc[] {
  const fullDir = dataDir(dir);
  const files = fs
    .readdirSync(fullDir)
    .filter((f) => f.endsWith(".md"))
    .sort();

  return files.map((file) => {
    const filePath = path.join(fullDir, file);
    const raw = fs.readFileSync(filePath, "utf-8");
    const parsed = matter(raw);
    const id = file.replace(/\.md$/, "");
    return {
      id,
      filePath,
      data: parsed.data ?? {},
      content: parsed.content.trim(),
    };
  });
}

export function readMarkdownFile(dir: string, id: string): MarkdownDoc | null {
  const filePath = path.join(dataDir(dir), `${id}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const parsed = matter(raw);
  return {
    id,
    filePath,
    data: parsed.data ?? {},
    content: parsed.content.trim(),
  };
}

export function writeMarkdownFile(
  dir: string,
  id: string,
  data: Record<string, any>,
  content: string
): void {
  const filePath = path.join(dataDir(dir), `${id}.md`);
  const file = matter.stringify(content ? `\n${content}\n` : "\n", data);
  fs.writeFileSync(filePath, file, "utf-8");
}

export function moveFile(from: string, toDir: string): void {
  const dest = dataDir(toDir);
  const fileName = path.basename(from);
  fs.renameSync(from, path.join(dest, fileName));
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9一-龯ぁ-んァ-ン]+/gi, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}
