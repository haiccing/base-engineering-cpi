# test/measure/

The tests of `lib/measure.js`.

## Tests

- **runs**: a run its answered headline, its action, its outcome, its ms its detail's by `guid`, 0 with none; a step null kept.
- **runs**: a run cut short on one step carries nothing into the next run of its action, on another step.
- **measure**: per step its time from the step log, its runs, its failures; a step with no runs; the runs between steps apart.
- **measure**: a step carrying runs but not yet logged, after the logged ones in the list's order; one the list does not have, last.
- **measure**: an entry counted for the line it is placed on, a late one above included; one whose label is no line for the step under way.
- **measure**: a wait inside a step, its time in `waitMs`, not in `timeMs`, the entry after it another step's.
- **measure**: the total, its work and its waits together the span.
- **measure**: a `note` with a line's label, its time the step under way's.
- **the tool log**: each entry of its shape in both files, a bad one refused, named by its line.
