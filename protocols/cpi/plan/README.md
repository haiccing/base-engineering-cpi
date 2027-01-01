# cpi/plan

The planning list's actions on CPI's `main`, between tasks.

## Links

- [next](next/): Says each task in progress and its next line, or the backlog's first line when none is in progress.
- [add](add/): Writes a line into CPI's backlog, at its top or before a backlog line.
- [take](take/): Takes a task up before it starts, moving its backlog line and the lines it pulls in to `wip/`.
- [pull](pull/): Pulls a backlog line into a task in progress, moving it beneath the task in `wip/`.
- [close](close/): Closes a task after it ends, removing its block from `wip/` with every line beneath it.
- [sources](sources/): Brings CPI's `sources/` to its sources list: the clones, the root over them and the release.
- [sources-list](sources-list/): Rebuilds the sources list from `gh`: the repositories of CPI's organisations.
- [sources-prune](sources-prune/): Keeps haicc's list of source folders to the folders that are there, after a task.
- [platform-state](platform-state/): Writes the Platform State Report: the state of every package and module in CPI's `sources/`.

## Concepts

- **Backlog**: `backlog/README.md` on `main`, the lines of work not yet taken up.
- **Backlog line**: a line of work, ``- `<label>`: <text>``.
- **wip/**: `wip/README.md` on `main`, the tasks in progress.
- **Pulling in**: a backlog line moved beneath a task in progress.
- **sources/**: CPI's working folder of clones, the release set and the report, never committed.
- **Sources list**: `scripts/sources.json`, the repositories `sources/` clones.
- **Release set**: `sources/release/`, each package's latest release.
- **Platform State Report**: `sources/platform-state/`, the state of every package and module.
