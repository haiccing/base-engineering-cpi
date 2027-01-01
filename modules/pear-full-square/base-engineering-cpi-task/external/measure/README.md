# measure

The handler that implements `cpi/task/measure`.

## Signature

- **Function**: `measure(exec, { flags })`, exported by the module.

## Attachments

- **measure**: the measures, `{ steps, between, total, toolLog }`, `steps` a step each `{ step, group, directive, timeMs, waitMs, runs, runsMs, failed, runsNotOk }`, `between` the runs with no step `{ runs, runsMs, runsNotOk }`, `total` the totals, `timeMs` the work and `waitMs` the waits, together the span from `from` to `to`, `{ from, to, timeMs, waitMs, runs, runsMs, failed, runsNotOk }`.
