# Reverse the lines of a file

![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/humbadahulahula/reverse-lines-file/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/humbadahulahula/reverse-lines-file/reward.svg)
[Bounty on make.fun](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

`main.ts` (Node 22) takes the input file path as its first CLI
argument and writes the file's lines to stdout in reverse order.
Lines are separated by LF only, so a CR inside a line is content and
is preserved exactly, as is all other UTF-8 text: the file is handled
as raw bytes with no decoding, trimming, or normalization. Empty
lines are kept as lines. A trailing final LF terminates the last line
rather than creating an extra empty line, and a final line without a
trailing LF still counts as a line. Output lines are separated by a
single LF with a final LF after the last line; empty input produces
empty output.

Run it with `node main.ts <input-file>`, for example
`node main.ts input.txt > reversed.txt`.
