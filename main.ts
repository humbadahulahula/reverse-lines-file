import { readFileSync } from "fs";

// Reverse the lines of a file.
//
// The first CLI argument is the input file path; the reversed lines go
// to stdout. Lines are separated by LF ("\n") only, so a CR inside a
// line is ordinary content and is preserved exactly. Empty lines are
// lines too. A trailing final LF terminates the last line rather than
// creating an extra empty line, while a final line without a trailing
// LF is still a line. Empty input produces empty output. Otherwise
// the output lines are separated by a single LF, with a final LF
// after the last line.
//
// The file is handled as raw bytes, so UTF-8 text (and any other
// bytes) round-trips byte-for-byte with no decoding, trimming, or
// normalization; LF (0x0A) can never occur inside a multi-byte UTF-8
// sequence, so scanning for it is safe.
//
// Instead of split()-ing into up to 1,000,000 line strings and then
// join()-ing a second full copy of a file that may be 64 MiB, scan
// backwards over the one Buffer with lastIndexOf and emit each line
// as a zero-copy subarray view. Writes are batched to roughly 1 MiB
// so stdout is not hit once per line on many-small-lines inputs.
const data = readFileSync(process.argv[2]);
const LF = 0x0a;
const NEWLINE = Buffer.from([LF]);
const FLUSH_AT = 1 << 20;

if (data.length > 0) {
  // `end` is the exclusive end of the line about to be emitted.
  // Dropping a trailing LF first makes it terminate the last line
  // instead of creating an extra empty line; a last line without a
  // trailing LF keeps its full extent. Note this still leaves one
  // empty line for input "\n" (end becomes 0) and a trailing empty
  // line for input "a\n\n" (the first line emitted is empty).
  let end = data.length;
  if (data[end - 1] === LF) end--;

  let chunks: Buffer[] = [];
  let buffered = 0;
  const flush = () => {
    if (chunks.length > 0) process.stdout.write(Buffer.concat(chunks, buffered));
    chunks = [];
    buffered = 0;
  };

  for (;;) {
    const start = end === 0 ? -1 : data.lastIndexOf(LF, end - 1);
    const line = data.subarray(start + 1, end);
    chunks.push(line, NEWLINE);
    buffered += line.length + 1;
    if (buffered >= FLUSH_AT) flush();
    if (start === -1) break;
    end = start;
  }
  flush();
}
