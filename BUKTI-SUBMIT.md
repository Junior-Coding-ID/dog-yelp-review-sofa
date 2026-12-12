# BUKTI — Dog v2 (belum submit)

- Slug: `u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde`
- Status: **BELUM di-submit, BELUM di-push** (sesuai instruksi build ini).
  File ini bukti build + tes lokal saja, bukan bukti submission.
- Tanggal build: 2026-12-12 (WIB)

## Entry terkunci (persis 119 karakter)

> ★★★☆☆ The human peels my fur off their pants with a lint roller like I didn't place it myself; I stay to redo the work.

## Build bertahap

1. `main.ts` v1 — Node-only (hanya `node:fs` + `node:path`, tanpa dependensi),
   menulis entry ke `/output/entry.txt` (bisa dioverride via `OUTPUT_PATH`
   untuk tes lokal), self-check awal: ≤199 karakter + satu baris.
2. Tes v1 di `/tmp/dog-v2-test/entry.txt`:
   119 karakter, 129 byte UTF-8, tanpa newline di akhir,
   bintang ter-encode benar (★ = `e2 98 85`, ☆ = `e2 98 86`).
3. Edit perkuat self-check: tepat 119 karakter, tepat 129 byte UTF-8,
   wajib diawali `★★★☆☆ `, tanpa `\n`/`\r`, tanpa spasi tepi, diakhiri `.`,
   plus read-back: isi file di disk harus identik byte-per-byte.
4. Tes 2x sesudah edit — hasil identik:
   - Run 1: `/tmp/dog-v2-run1/entry.txt` — 119 kar, 129 byte, self-check OK
   - Run 2: `/tmp/dog-v2-run2/entry.txt` — 119 kar, 129 byte, self-check OK
   - `cmp` kedua file: identik

## Hash entry.txt (kedua run sama)

```
5621ccc542a45450eef2170ee25109d0e914505f762efcd14a0ff693a0f0a52f  entry.txt
```

## File

- `main.ts` — program entry (Node-only)
- `README.md` — badge lisensi/entry/Node + cara run
- `LICENSE` — MIT
- `BUKTI-SUBMIT.md` — file ini
