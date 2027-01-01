# test/

The tests of base-engineering-cpi, a folder each, on fixtures the tests make.

## Links

- [backlog](backlog/)
- [cpi](cpi/)
- [info](info/)
- [measure](measure/)
- [modules](modules/)
- [orgs](orgs/)
- [packages](packages/)
- [run](run/)
- [steps](steps/)
- [third-party](third-party/)
- [wip](wip/)

## Tests

- **Fixtures**: stand-in layers, a stand-in `main` and a stand-in CPI with bare remotes, made by `stand-in.js`, never CPI's own.
- **Run**: `brittle-bare test/*/*.test.js`, Bare installed.

## Left out

- **thirdParty's npm install and GitHub entries**: they reach npm's registry and GitHub, run by the planning list's sources update.
- **Known issue**: `lib/next.js`, `lib/list.js` and `wip.js`'s `closed` are tested only through the handlers of `cpi/task` and `cpi/plan`.
