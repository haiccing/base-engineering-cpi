# handlers/

The package's handler mapping: each action joined to its handler, in one file.

## Mapping

- **The file**: `mapping.json`, an entry per action, keyed on `<protocol>/<action>`.
- **An entry**: protocol, action, input variant, output variant, handler, `build` and `runtime`.
- **The handler**: `<org>/<module>/<function>`, a function the module exports.
- **build**: the action runs standalone from the bundle.
- **runtime**: the action is in the runtime's mapping.
