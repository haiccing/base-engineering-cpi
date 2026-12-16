# sources-list

The sources list from `gh`, local's: CPI's organisations' repositories, committed and pushed when it changed.

Local's, its `gh` listing an organisation's repositories (a cloud
session's cannot). The organisations `orgs.json`'s, every role
(`orgsWith`); each organisation's non-archived repositories, a profile
repository (`.github`) left out, sorted, the sources list's `code`
(`scripts/sources.json`, `SOURCES_JSON`). Changed, the list written,
committed alone with the message given and pushed to origin's `main`.

## Signature

`sourcesList(exec, { args, flags, dryRun })`: requested as
`cpi-plan/sources-list --message=<text> [--at=<CPI checkout>]
[--dry-run]`; its record declares `dryRun`.

## Arguments

- `args`: none.
- `flags`: `message`, the commit's, required; `at`, a folder in the CPI
  checkout, CPI found from it (`cpiOf`), the current folder by default.
- `dryRun`: `gh` read, what it would write, commit and push said,
  nothing written, nothing committed or pushed.

## Returns

- `Listed: scripts/sources.json, <n> repositories, <a> added (...), <r>
  removed (...); committed <hash>, pushed.`, logged at `info`.
- Unchanged: `scripts/sources.json unchanged, <n> repositories: nothing
  written; nothing to push.`; the page left uncommitted by a failed
  commit, committed with the message given, `the page a failed commit
  left committed, <hash>;`; then, with commits not pushed (a push
  refused before), `<n> commits not pushed, pushed.`, the push alone.
- A dry run: `Dry run: scripts/sources.json would be written, ...;
  nothing written.`, or unchanged, what again would commit and push.

Attached: `sources-list` (`sources-list`), `{ repositories, added,
removed, commit, dryRun }`, `commit` the commit made or `null`.

## Errors

- An argument; no message.
- Not in a CPI checkout; no `orgs.json`, or not of its form; no sources
  list.
- `gh` failing, its stderr said.
- The push refused: stopped, the commit kept, nothing forced; run again,
  the push alone.
