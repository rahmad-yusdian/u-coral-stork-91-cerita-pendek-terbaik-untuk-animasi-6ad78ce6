// Entry for make.fun's "Cerita Pendek Terbaik untuk Animasi AI" bounty.
// This program writes one original Indonesian short story to
// /output/entry.txt. The story must be at most 1000 characters.
// The output is deterministic: the same story is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY = `Di ujung desa, tinggal seorang anak bernama Bima yang tak pernah melihat laut, meski rumahnya hanya seratus langkah dari pantai. Kakinya lumpuh sejak kecil, dan jendela kamarnya adalah satu-satunya laut yang ia kenal.

Setiap sore, Bima menggambar ombak di buku bekasnya—ombak yang lebih biru dari langit, perahu yang lebih besar dari rumah. Neneknya selalu berkata, "Laut itu sabar, Nak. Ia menunggu siapa saja yang berani bermimpi."

Suatu pagi, Nenek mendorong kursi roda tua Bima menyusuri jalan berpasir menuju pantai. Angin asin menyentuh wajahnya. Untuk pertama kali, Bima mendengar ombak bukan dari cerita, melainkan dari dadanya sendiri yang berdegup kencang.

Ia menutup mata, membentangkan tangan, dan berteriak, "Aku di sini, Laut!"

Sejak hari itu, jendela Bima tak lagi sekadar jendela. Ia menjadi pintu—pintu menuju dunia yang selalu menunggunya.`;

if (STORY.length < 1 || STORY.length > 1000 || STORY.trim().length === 0) {
  throw new Error(
    `Story must be between 1 and 1000 characters, got ${STORY.length}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), STORY, "utf8");
console.log(`Wrote entry.txt (${Buffer.byteLength(STORY, "utf8")} characters).`);
