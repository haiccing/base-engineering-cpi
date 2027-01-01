# cpi/task/check

Checks the format of a task's list and of its step log, and reports what it can detect in them.

## Request

- **Form**: `cpi/task/check [--at=<folder>]`.

## Input

- **at**: the layer's folder, the current folder by default.

## Output

- **The format checked**: the counts of the list's lines and the log's entries when both are of their format.
- **The report**: each case it detects, a line each, refusing nothing.
- **A review without its sign-off**: a line with a review and no `signed-off`.
- **A `C` line without its checkpoint**: a `C` line with no checkpoint with the collaborator.
- **A failure left open**: a `failed` line that did not end and has no evaluation after it.
- **An evaluation after its route**: an evaluation logged after its route's lines.
- **A route not in the list**: a route's lines, its `update` line among them, not in the list.
- **Closing-review's route without package-test**: closing-review routed back without package-test.
- **A tool-log entry after the handover**: a cloud entry of the tool log after the handover to local.
