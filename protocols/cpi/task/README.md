# cpi/task

A task's actions on its layer, a branch `task/<label>`.

## Links

- [next](next/): Says the next line of a task's list that is not yet logged.
- [route](route/): Prints the lines of a route to add directly after a task's position.
- [check](check/): Checks the format of a task's list and of its step log, and reports what it can detect in them.
- [measure](measure/): Measures a task's steps from its layer's logs: time worked and waited, tool runs and failures per step.
- [log](log/): Appends an entry to a task's step log.

## Concepts

- **List**: the layer's `steps.md`, a line a step.
- **Line**: a step of the list, named by its label.
- **Directive**: how a line runs: `C` with the collaborator, `A` autonomous, `N/A` skipped.
- **Side**: where a line runs: `cloud` or `local`.
- **Log**: the layer's `steps.jsonl`, an entry a line of JSON, appended only.
- **Position**: the line where the task stands.
- **Commit line**: a line labelled `commit`, committing and pushing the layer.
- **Failure**: a line's `failed` entry, resolved by the line's `done` after it.
- **Evaluation**: a line the task leader may add after a failure, deciding to resume, route or halt.
- **Route**: the lines a line names to add after the position.
- **Sign-off**: the step log's `signed-off` entry, a review line's done.
- **Checkpoint**: the collaborator's entry closing a `C` line.
- **Free entry**: a `note`, anything worth knowing beside the steps, changing no line.
- **Wait**: a `waiting` entry, the time from it to the next entry waited for the collaborator.
- **Tool log**: the layer's `headline.jsonl` and `detail.jsonl`, an entry a line of JSON in each, linked by `guid`, written by what runs the action.

## Scope

- **Reading and logging**: the actions read a layer and append to its step log, nothing else.
- **The rest CPI's scripts**: opening, committing, testing, pushing and releasing are CPI's scripts' work until CPI runs on its handlers.
