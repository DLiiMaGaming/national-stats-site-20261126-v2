// StatistikNusa — program penyerahan (entrypoint) untuk make.fun.
// Menyalin app/ dan screenshots/ dari repositori ini ke direktori keluaran
// dan menulis /output/dossier.json memakai pustaka dossier bawaan kit.
// Dijalankan dua kali oleh grader; kedua hasil harus identik byte demi byte.

import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function handIn() {
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  cpSync(join(here, "app"), join(outDir, "app"), { recursive: true });
  cpSync(join(here, "screenshots"), join(outDir, "screenshots"), { recursive: true });
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(outDir, "dossier.json"), dossier);
}

handIn();
