# sources

CPI's `sources/` brought to its sources list, the planning list's: its clones, the root over them, the release.

`--refresh`, the planning list's sources update alone, never a task's:
every part brought up to date. Without it (a session's start): each
part only where absent, nothing present changed. Again, nothing new
fetched. No refresh by hash: the root's third-party code always at
latest. No guard: a clone with local changes not checked.

## Parts

- **`code/`**: each repository of the sources list
  (`scripts/sources.json`, `SOURCES_JSON`) cloned shallow, whole (a
  clone left sparse widened); `--refresh`: a clone there fetched to its
  default branch, the remote's `HEAD`, checked out under that branch's
  name; a clone the list does not name removed, said, its organisation
  folder kept.
- **The root** (`--refresh`, or `code/node_modules/` absent): from CPI's
  one third-party list at its latest (`readThirdPartyList`,
  `thirdParty`): `code/package.json`, its `workspaces` the modules
  organisations' clones (`orgs.json`) but those the list names, its
  `dependencies` the list, `assemble.omit` what the active packages of
  the packages organisations omitted (two differing thrown),
  `assemble.platforms` haicc's pins'; `code/node_modules/`, the list
  installed, the modules linked by name; no lockfile kept.
- **The release** (`--refresh`, or no organisation's manifest in
  `release/`): haicc's packages written from the list's packages, each
  of their organisations downloaded by haicc, each package from its own
  latest release, one with none skipped, said.

## Signature

`sources(exec, { args, flags })`: requested as `cpi-plan/sources
[--refresh] [--fetched=<org>/<repo>] [--at=<CPI checkout>]`.

## Arguments

- `args`: none.
- `flags`: `refresh`, the full update; `fetched`, a repository fetched
  already (by `sources.sh`, `base-linux-haicc`), counted with those
  fetched here; `at`, a folder in the CPI checkout, CPI found from it
  (`cpiOf`), the current folder by default.

## Returns

- `Sources[, refreshed]: <n> repositories, <c> cloned, <f> fetched, <r>
  removed (...); the root written, <m> modules, <k> third-party
  entries; the release composed, <p> packages of <o> organisations.`
  (`the root kept`, `the release kept` where kept), logged at `info`;
  each clone removed and haicc's download lines logged at `info`.

Attached: `sources` (`sources`), `{ code: { repositories, cloned,
fetched, removed, active }, refresh, root, release, bare }`: `root`
`{ workspaces, list, packages, github, addons, aliases, omit }` or
`null` when kept; `release` `{ packages, orgs, composed }` or `null`.

## Errors

- An argument; `--fetched` without a repository.
- Not in a CPI checkout; no sources list; the third-party list's entries
  clashing or of another form, named, before anything is fetched.
- A clone, a fetch, its default branch failing: thrown, the rest not
  started.
- The active packages' omissions differing, both named; npm's install;
  haicc's download.
