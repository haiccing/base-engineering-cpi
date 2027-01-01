# cpi/task/next

Says the next line of a task's list that is not yet logged.

## Request

- **Form**: `cpi/task/next [--at=<folder>]`.

## Input

- **at**: the layer's folder, the current folder by default.

## Output

- **A failure**: a failed line the task stands at is said instead, with its note, its `done` to follow once it is resolved; an evaluation added after it is the next line.
- **The next line**: the line of the list where the task stands, said and attached as `next`.
