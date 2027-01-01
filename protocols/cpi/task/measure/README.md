# cpi/task/measure

Measures a task's steps from its layer's logs: time worked and waited, tool runs and failures per step.

## Request

- **Form**: `cpi/task/measure [--at=<folder>]`.

## Input

- **at**: the layer's folder, the current folder by default.

## Output

- **The steps measured**: per step its time, its wait, its tool runs and its failures, attached as `measure`.
- **A wait apart**: the time waited for the collaborator is in no step's time.
- **Its tool runs**: read from the tool log, each counted for the step it was run with.
