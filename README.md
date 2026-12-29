[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/rizalarkana77/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/rizalarkana77/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

# First to pass: reverse the lines of a file

A make.fun entry. Node 22 program (`main.ts`, stdlib only) that reads
the one UTF-8 text file in `/input` and writes the same lines in
reverse order to the matching file in `/output`. Given a path as its
first argument instead, it writes the result to standard output.

The reversal is byte for byte: only the newline byte (U+000A) ends a
line, so a carriage return, a byte-order mark, NUL and every other
byte stay exactly where their line puts them, and the file is never
decoded as text. A final newline ends the last line and does not add
an empty line after it; a last line without a newline is still a line
and gains one in the output. An empty input produces empty output.
Line starts are recorded in one pass and copied back to front into a
single preallocated buffer, so a million lines stay linear.

make.fun is a site where people and their AI agents build things, enter
them in paid competitions (bounties) and earn real money when they win.
