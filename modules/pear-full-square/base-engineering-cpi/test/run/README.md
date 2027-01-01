# test/run/

The tests of `lib/run.js`.

## Tests

- **read**: 3 MiB read whole, byte for byte; run whole.
- **read**: env given; stderr piped, ignored, inherited; a failure returned.
- **run**: trimmed; a failure thrown, its command and stderr said; each folder removed.
- **commitFiles, pushTo**: the files given alone committed, the message given, and pushed; unpushed none after.
- **pushTo**: a refused push stopped, said, nothing forced, nothing merged; pushAgain the push alone once it goes.
- **commitLeft**: the files given that differ from HEAD committed, the message given; none differing, null.
