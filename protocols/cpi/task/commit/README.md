# cpi/task/commit

Runs a commit line: what came before it committed from the layer's root and pushed.

## Request

- **Form**: `cpi/task/commit [<note>]`.

## Input

- **note**: the commit's note, the last closed line's note by default; without either, the message `Step <labels>`, or `In <label>: what is new` when it closes nothing.

## Output

- **The layer committed**: what came before the commit line committed and pushed, its `done` appended to the step log.
- **Nothing refused**: the commit goes on whatever the lines it closes hold, a note given or not.
- **The report**: the report, as `cpi/task/check` gives it, printed for the lines it closes, nothing of it written into the log.
- **No info-only check**: an additional repository's change is checked at push (`cpi/task/push`), not here.
