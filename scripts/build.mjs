import { spawnSync } from "node:child_process";

const real = process.env.DATABASE_URL?.trim() ?? "";
const usable = real.startsWith("postgres") && !real.includes("placeholder:placeholder");
const placeholder = "postgresql://placeholder:placeholder@127.0.0.1:5432/placeholder?schema=public";

if (!usable) process.env.DATABASE_URL = placeholder;

const generate = spawnSync("npx", ["prisma", "generate"], { stdio: "inherit", env: process.env });
if (generate.status !== 0) process.exit(generate.status ?? 1);

if (usable) {
  const push = spawnSync("npx", ["prisma", "db", "push", "--skip-generate"], { stdio: "inherit", env: process.env });
  if (push.status !== 0) process.exit(push.status ?? 1);
}

const build = spawnSync("npx", ["next", "build"], { stdio: "inherit", env: process.env });
process.exit(build.status ?? 1);
