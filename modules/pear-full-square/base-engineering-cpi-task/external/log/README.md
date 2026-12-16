# log

An entry appended to a task's step log, `steps.jsonl`: its event, its line's label, who did it, its note.

The arguments and the optional fields, flags, typed here, at the
action's boundary (`--signed-off` a boolean, `--with` and `--outcome`
strings); the entry's shape then checked once, where it enters, by
`base-engineering-cpi`'s `lib/steps.js`'s `append`, its time now;
nothing before it rewritten. Who wrote it and where it falls not
judged. Run again, it appends again: the log append only, an entry
never rewritten. A hand-edited entry not of the shape is not checked on
read: `cpi-task/check` finds it.

## Signature

`log(exec, { args, flags })`: requested as `cpi-task/log <event>
<label> <by> <note> [--with=<who>] [--outcome=<outcome>]
[--signed-off=true|false] [--at=<folder>]`.

## Arguments

- `args`: the event (`done`, `skipped`, `signed-off`, `failed`,
  `checkpoint`); the line's label, with its pointer where it has one
  (`evaluate push`, one argument); the actor; the note.
- `flags`: `with`, `outcome`, `signed-off` (`true` or `false`), the
  entry's optional fields; `at`, the layer, the current folder by
  default.

## Returns

`Logged: <event> <label>, by <by>.` Attached: `entry` (`entry`), the
entry as appended. Logged at `info`.

## Errors

- Not four arguments; a flag not one of `with`, `outcome`,
  `signed-off`, `at` (`--signedOff=true` among them), nothing written;
  `--signed-off` not `true` or `false`; `--with` or `--outcome` without
  a value.
- The entry not of the log's shape (`not a step log entry (...)`):
  nothing written.
- The log's last line unended: nothing written.
- The folder not a task's layer: no `steps.md`.
