# test/

The tests of base-engineering-cpi-plan, a section per file, each test by its name.

On fixtures the tests make, never CPI's own: a stand-in main and
stand-in CPI checkouts with bare origins (`base-engineering-cpi`'s
`test/stand-in.js`), their `sources/` their own, GitHub's URLs read as
bare repositories, haicc and `gh` stand-ins; every scratch folder
removed after. Left out and why, each file's section: GitHub, its
organisations' lists and the real `gh`, npm and the network, local's
runs alone.

## `cpi-plan.test.js`

On a stand-in main and CPI checkouts, each with a bare origin, a
task's layer pushed to `origin/task/<label>`; a refused push another
writer's clone pushing first. Left out: GitHub's `main` and its rules,
the real pushes: local's and cloud's runs on CPI.

- cpi-plan/next: the tasks in progress, each its next line from its layer's remote branch, the commands cpi-task's; one not read, said; nothing written
- cpi-plan/next: a task with an out-of-order log, its next line from the placed entries, not a problem; the unplaced reported beside it, warned
- cpi-plan/next: nothing in progress, the backlog's first; the backlog empty, said
- cpi-plan/next: the pages not valid, thrown, each problem said
- cpi-plan/next: not CPI's main, a layer or neither, thrown
- cpi-plan/add, /take, /pull, /close: a task's round trip, each its pages committed alone, the message given, and pushed
- cpi-plan/add, /take, /pull, /close: only the pages written committed, another change left as it was
- cpi-plan/add, /take, /pull, /close: again, nothing written, nothing to push, warned
- cpi-plan/take: a push refused, stopped, nothing forced, the commit kept; again, refused again; brought together by hand, again the push alone
- cpi-plan/take, /close: a commit failed after the pages were written; again, what it left committed with the message given, then pushed
- cpi-plan/take, /pull: a line another backlog line pulls in refused, named, nothing written
- cpi-plan/add, /take, /pull, /close: the pages not valid, refused, nothing written
- cpi-plan/add, /take, /pull, /close: a usage refused by its own name, a refusal nothing written

## `sources.test.js`

On a stand-in CPI, its `sources/` its own, GitHub's URLs read as a
folder of bare repositories (git's `url.<base>.insteadOf`), its
third-party list empty: no npm, no network; haicc's download a stand-in.
Left out: npm's install of the third-party list, real GitHub clones,
haicc's real download: local's runs and the planning list's sources
update.

- cpi-plan/sources: cloned without --refresh, each on its default branch; the root written from the list, its modules the modules organisations', its omissions the active packages', no lockfile; the release composed by haicc's download
- cpi-plan/sources: --refresh fetched to the default branch, checked out under its name; again nothing fetched; without --refresh nothing present changed, the root and the release kept
- cpi-plan/sources: --refresh, a clone not listed removed and named, its organisation folder kept; a folder with none kept; again none removed
- cpi-plan/sources: the active packages' omissions differing, thrown, both named
- cpi-plan/sources: a clone failing, thrown, named; the repositories not yet started left out
- cpi-plan/sources: a third-party list naming an entry twice, or one of another form, thrown, named, nothing cloned
- cpi-plan/sources: a usage refused, an argument or --fetched without a repository; not in a CPI checkout, thrown

## `sources-list.test.js`

On a stand-in CPI with a bare origin; `gh` a stand-in first on `PATH`,
its answers the test's, its calls recorded. Left out: the real `gh`,
GitHub's lists of an organisation's repositories, local's runs alone (a
cloud session's `gh` lists no organisation).

- cpi-plan/sources-list: orgs.json's organisations, each its repositories from gh, paged, an archived and a profile one left out; changed, written, committed alone with the message given, pushed; again, unchanged, nothing written, nothing to push
- cpi-plan/sources-list: a dry run, gh read, what it would write, commit and push said, nothing written
- cpi-plan/sources-list: a commit failed after the list was written; again, what it left committed with the message given, then pushed; a push refused, stopped, nothing forced, again the push alone
- cpi-plan/sources-list: gh failing, thrown, nothing written; a usage refused, an argument or no message

## `sources-prune.test.js`

On a stand-in CPI, its `sources/` a link to a scratch folder, haicc a
stand-in taking an entry off its list. Left out: haicc's real list of
source folders, the planning list's, after a task.

- cpi-plan/sources-prune: each folder entry gone taken off by haicc, said; the folders there and the other sources kept; sources/ the link resolved
- cpi-plan/sources-prune: every folder there, nothing pruned, haicc not called
- cpi-plan/sources-prune: sources/ or its list not there, thrown, nothing pruned; a usage refused

## `platform-state.test.js`

On a stand-in CPI, its `sources/` a stand-in root of four modules and
three packages, a packages organisation with no folder, a package of an
organisation `orgs.json` does not name. Left out: CPI's real
`sources/`, the planning list's sources update's.

- cpi-plan/platform-state: state.json, the organisations orgs.json's packages organisations, the platforms the pins', the statuses carried; every package of their folders whatever its status, every module; answered, the problems warned
- cpi-plan/platform-state: report.md, its heading, the platforms, a package a row, a module a row, the problems after the tables; run again, written anew
- cpi-plan/platform-state: a usage refused, an argument; nothing written
