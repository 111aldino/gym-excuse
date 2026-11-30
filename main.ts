// Penulis alasan gym: satu pesan, satu berkas keluaran.
// Folder tujuan dibaca dari environment agar mudah diarahkan saat pengujian.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const destinationDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputName = "entry.txt";
const textEncoding = "utf-8";

// Kalimat final — ditulis persis tanpa tambahan baris baru.
const excuseText = "I can't today — my orange cat's asleep on my gym bag, and she's scarier than my trainer.";

// Buat folder keluaran bila belum ada (termasuk folder induknya).
function prepareDestination(dirPath: string): void {
  mkdirSync(dirPath, { recursive: true });
}

// Simpan teks ke berkas dan kembalikan lokasi lengkapnya untuk dicatat.
function persistExcuse(dirPath: string, content: string): string {
  const targetPath = join(dirPath, outputName);
  writeFileSync(targetPath, content, textEncoding);
  return targetPath;
}

prepareDestination(destinationDir);
const resultPath = persistExcuse(destinationDir, excuseText);
console.log(`Saved ${excuseText.length} characters -> ${resultPath}`);
