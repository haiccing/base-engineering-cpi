# measure

A task's steps measured from its layer's logs, reading only: per step the time spent, the tool runs, the failures.

Its list and step log walked together (`base-engineering-cpi`'s `lib/steps.js`, each entry
placed, none judged), its tool log, `log.jsonl`, read
(`base-engineering-cpi`'s `lib/measure.js`); what each counts: `base-engineering-cpi`'s README, "The steps
measured". The entries placed alone measured, one out of order left
out, said. Nothing written.

## Signature

`measure(exec, { flags })`: requested as `cpi-task/measure [--at=<folder>]`.

## Arguments

- `flags`: `at`, the layer, the current folder by default.

## Returns

`Measured: <n> steps, <m> min logged (<first entry's time> to <last's>);
<r> tool runs, <ms> ms, <k> not ok; <f> failed entries.`, then `With no
step (task_step null): <r> runs, <ms> ms, <k> not ok.`, or, no
`log.jsonl`, `No log.jsonl in the layer: no tool runs recorded; each
step's time its span only.`; runs on a step the list does not have,
`Runs on steps the list does not have: <step>, ...`; entries out of
order, `Out of order, not placed, left out: entry <k> (<event> <step>),
...`. Attached: `measure`
(`measure`), `{ steps, between, total, toolLog }`: a step each, `{ step,
group, directive, timeMs, runs, runsMs, failed, runsNotOk }`, `step` the
line's label, its pointer aside, `group` its number's first part, or
`null`; `between`,
the runs with no step, `{ runs, runsMs, runsNotOk }`; the totals, `{
from, to, timeMs, runs, runsMs, failed, runsNotOk }`; `toolLog` whether
`log.jsonl` was there.
What it said logged at `info`.

## Errors

- The folder not a layer.
- A list not of the format, or a step log line not JSON.
- A tool log entry not of its shape, or an answered entry not of the
  boundary's line, named by its line.
