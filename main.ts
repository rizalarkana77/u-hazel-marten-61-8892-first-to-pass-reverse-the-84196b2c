import { readdirSync, readFileSync, writeFileSync, writeSync } from "node:fs";

// Reverse the lines of a file byte for byte. Only LF (0x0A) ends a
// line: a CR, a BOM, NUL and every other byte belong to their line
// and are copied unchanged, so the file is never decoded as text.
// A final LF ends the last line and does not add an empty line
// after it; a last line without an LF is still a line and gains
// one in the output. An empty file gives an empty output.
function reverseLines(buf: Buffer): Buffer {
  // Record where each line starts. The end of a line is one byte
  // before the next line's start (that byte is its LF), or the end
  // of the file, less a final LF when the file has one.
  const starts: number[] = [];
  let pos = 0;
  while (pos < buf.length) {
    starts.push(pos);
    const nl = buf.indexOf(10, pos);
    if (nl === -1) break;
    pos = nl + 1;
  }
  const lastEnd =
    buf.length > 0 && buf[buf.length - 1] === 10
      ? buf.length - 1
      : buf.length;

  // One preallocated output: the input's bytes, plus one LF when
  // the last line had none. Copy each line's bytes back to front,
  // each followed by a single LF. No per-line allocation, so a
  // million lines stay linear.
  const out = Buffer.alloc(
    buf.length === 0 ? 0 : buf.length + (lastEnd === buf.length ? 1 : 0),
  );
  let at = 0;
  for (let i = starts.length - 1; i >= 0; i--) {
    const start = starts[i];
    const end = i + 1 < starts.length ? starts[i + 1] - 1 : lastEnd;
    buf.copy(out, at, start, end);
    at += end - start;
    out[at++] = 10;
  }
  return out;
}

// Brief mode: first argument is the input path, answer to stdout.
// Grader mode (no argument): read the one file in /input and write
// the matching file in /output, printing nothing.
const arg = process.argv[2];
if (arg !== undefined) {
  const out = reverseLines(readFileSync(arg));
  // A pipe may take only part of a write; loop until all is out.
  let written = 0;
  while (written < out.length) {
    written += writeSync(1, out, written, out.length - written);
  }
} else {
  const files = readdirSync("/input");
  const name = files.find((n) => n.endsWith(".in")) ?? files[0];
  writeFileSync(
    "/output/" + name.replace(/\.[^.]*$/, "") + ".out",
    reverseLines(readFileSync("/input/" + name)),
  );
}
