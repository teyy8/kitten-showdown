// "Sleepy Ginger" — Cutest Kitten Picture Showdown entry (Node 22, standard library only).
// A tiny ginger kitten fast asleep on its back on a white knitted cardigan,
// front paws up, pink toe beans showing, eyes closed in a sleepy yawn.
// Warm sunlight, wooden floor, no text, no other animals — just the kitten,
// big in the frame so it reads clearly even at thumbnail size.
// The image is the entry.jpg beside this file; this program copies it to
// the output directory. The gate takes a whole PNG or JPEG of at most 1 MiB and
// 1024 by 1024 pixels, and the judge sees exactly the bytes copied.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.jpg', import.meta.url);
copyFileSync(src, join(outDir, 'entry.jpg'));
copyFileSync(src, join(outDir, 'entry.png'));

// Local gate check: the copied file must be a JPEG of at most 1 MiB and
// 1024 by 1024 pixels, or the sealed scorer refuses the entry. Read the
// JPEG frame header (SOF) for its pixel size, the same way the kit's
// starter does, and name any limit the picture is past on stderr.
import { closeSync, fstatSync, openSync, readSync } from 'node:fs';

const fd = openSync(src, 'r');
let bytes: number;
let head: Buffer;
try {
  bytes = fstatSync(fd).size;
  head = Buffer.alloc(Math.min(bytes, 4 * 1024 * 1024));
  head = head.subarray(0, readSync(fd, head, 0, head.length, 0));
} finally {
  closeSync(fd);
}
const u16 = (at: number): number => (head[at]! << 8) | head[at + 1]!;
let size: { width: number; height: number } | null = null;
if (head.length >= 3 && head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff) {
  let at = 2;
  while (at + 9 <= head.length && head[at] === 0xff) {
    const m = head[at + 1]!;
    if (m === 0xff) at += 1;
    else if (m === 0x01 || (m >= 0xd0 && m <= 0xd8)) at += 2;
    else if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      size = { width: u16(at + 7), height: u16(at + 5) };
      break;
    } else if (m === 0xd9 || m === 0xda) break;
    else at += 2 + u16(at + 2);
  }
}
if (bytes > 1048576) console.error(`picture cap: entry.jpg is ${bytes} bytes (max 1048576)`);
if (size === null) console.error('picture: entry.jpg is not a JPEG whose size can be read');
else if (size.width > 1024 || size.height > 1024) console.error(`picture cap: entry.jpg is ${size.width}x${size.height} pixels (max 1024x1024)`);
else console.log(`entry.jpg: ${bytes} bytes, ${size.width}x${size.height} pixels — within the gate limits`);
