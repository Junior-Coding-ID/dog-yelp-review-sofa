# BUKTI-SUBMIT — Dog v1 (sapuan 05:00 WIB 12 Des 2026)

Bounty: https://make.fun/competitions/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde
Judul: "Your dog's one-line Yelp review of living with you"
R2 dijadwalkan 05:27 WIB 12 Des 2026. Build ini selesai SEBELUM R2; submit ke make.fun
(repo GitHub + submit) adalah tugas parent via browser — BUKAN bagian build ini.

## Teks final (FINAL LOCK — tidak diubah)

> ★★★★☆: The human bans me from the sofa but steals my floor pillow; I return because that sofa sheds popcorn after movie night.

- Karakter: **126** (dihitung code-point, batas gate 1–199) — LOLOS gate.
- Byte: 136 (UTF-8, karena ★).
- File output: `/output/entry.txt` berisi teks di atas persis, tanpa newline tambahan.

## main.ts (ringkas)

- `import { mkdirSync, writeFileSync } from "node:fs"` — Node API saja, TANPA API Deno.
- Konstanta `REVIEW` = teks FINAL LOCK persis.
- Self-check gate: throw kalau panjang di luar 1–199 karakter atau kosong.
- `mkdirSync("/output", { recursive: true })` lalu `writeFileSync("/output/entry.txt", REVIEW, "utf8")`.
- Clean-room: ditulis sendiri di sesi tercatat ini; tidak menyalin kode dari sesi/repo lain;
  tidak membaca file kode lama.

## Hasil tes lokal

| Tes | Hasil |
|---|---|
| `node main.ts` run 1 + run 2 (chunk 1) | sha256 `9a8d19d998d00aebab4bbb263e98fa6e56e0deb8ef894bdc3a1285bffb4fd90c` — **byte-identik** |
| `node main.ts` run 1 + run 2 (setelah edit chunk 2) | sha256 sama persis — **byte-identik** |
| Simulasi grader (cwd read-only `/tmp/ro-cwd`, chmod 555) | `/output/entry.txt` tertulis benar, sha256 sama — **OK** |
| Isi `/output/entry.txt` | teks FINAL LOCK persis, 126 karakter, 136 byte |
| Grep pola terlarang (`process.cwd` / `__dirname` / `argv[2]` / `rmSync`) | **0** (grep exit 1 = tidak ada yang cocok) |

Node: v24.22.1.

## Duel FASE 1 (bukti dari arsip sapuan 21:00 11 Des)

- Teks ini hasil FASE 1 ChatGPT + duel silang **15/15**; varian sofa menang **5-0**.
- Arsip: `~/workspace/bounty-21h00-11des/dog-v1-fase1-chatgpt.txt` dan
  `~/workspace/bounty-21h00-11des/dog-v1-duel-silang-chatgpt.txt`.
- Share ChatGPT: https://chatgpt.com/share/6b1c09a3-b528-83ec-a686-a8b927a01ea0

## Cek duplikat (exact-phrase web)

- Query: `"The human bans me from the sofa but steals my floor pillow"`
- Hasil: **0 hasil verbatim**. Hasil yang muncul hanya tematik (sofa/bantal anjing/kucing),
  tidak ada yang memuat frasa persis ini. Teks dianggap orisinal.

## Git lokal

- Repo lokal: `~/workspace/bounty-05h00-12des/dog-v1/` (git init di sesi ini)
- Commit: `0ae117d` — "Dog v1: one-line Yelp review, 126 chars, FINAL LOCK"
- Identitas lokal: `Budi si Flash <bud@makefun.local>`
- Repo GitHub BELUM dibuat (tugas parent via browser).

## Flag reproduced

- Tidak ada. Semua langkah di atas jalan tanpa blokir.
