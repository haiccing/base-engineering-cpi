# external/

The module's actions, each a handler of the protocol `cpi-task`, run on a task's layer.

Each `fn(exec, form)`, its name the action's: the execution context
first, then the form, `{ protocol, action, uri, args, flags }`. Each
logs through `exec.log` and `exec.step` and answers in natural
language, the outcome first; a failure thrown. One action reaching
another by request, `exec.run(words)`, never a function call:
`cpi-task/commit`'s done, a request to `cpi-task/log`. `push`,
`integrate` and `publish` local's, each with its dry run, `dryRun` in
its form.

## Links

- [next](next/)
- [route](route/)
- [check](check/)
- [measure](measure/)
- [log](log/)
- [open](open/)
- [commit](commit/)
- [close](close/)
- [setup](setup/)
- [update](update/)
- [update-base](update-base/)
- [test](test/)
- [push](push/)
- [integrate](integrate/)
- [publish](publish/)
