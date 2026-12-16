# external/

The module's actions, each a handler of the protocol `cpi-plan`, run on a CPI checkout's main.

Each `fn(exec, form)`, its name the action's: the execution context
first, then the form, `{ protocol, action, uri, args, flags }`,
`dryRun` in it where its record declares it (`sources-list`). Each
logs through `exec.log` and `exec.step` and answers in natural
language, the outcome first; a failure thrown.

## Links

- [next](next/)
- [add](add/)
- [take](take/)
- [pull](pull/)
- [close](close/)
- [sources](sources/)
- [sources-list](sources-list/)
- [sources-prune](sources-prune/)
- [platform-state](platform-state/)
