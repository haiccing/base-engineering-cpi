# cpi/task/log

Appends an entry to a task's step log.

## Request

- **Form**: `cpi/task/log <event> <label> <by> <note> [--with=<who>] [--outcome=<outcome>] [--at=<folder>]`.

## Input

- **event**: what happened, one of `done`, `skipped`, `signed-off`, `failed`, `checkpoint`, `note` or `waiting`.
- **label**: the line's label, with its pointer where it has one, as one argument; for a `note`, any word.
- **by**: who did it, one of `task-leader`, `task-creator`, `implementer`, `reviewer`, `digester` or `researcher`.
- **note**: what was done, in a few words.
- **with**: who worked on it alongside, on any entry.
- **outcome**: the outcome an evaluation's or a checkpoint's entry records.
- **at**: the layer's folder, the current folder by default.

## Output

- **The entry appended**: the entry, appended to the task's step log as given.
- **A `note`**: changes no line, whatever its word.
- **A `waiting`**: changes no line, logged by the task leader as a question is put to the collaborator.
- **Refused only on its shape**: an entry is refused only when not of the log's format.

## Known issues

- **Known issue**: a step's pointer needs a how-to.
