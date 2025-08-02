# PCF JSON Viewer

A Power Apps Component Framework (PCF) control that fetches data from a JSON API and renders the result in a table.

## Usage
1. Set the **API URL** property of the control to an endpoint that returns a JSON array.
2. The control calls the endpoint and displays the returned objects in a table with column headers inferred from the JSON keys.

## Building
This project uses the [Power Apps CLI](https://learn.microsoft.com/power-apps/developer/component-framework) and `pcf-scripts`.

```
# Install dependencies (requires access to npm registry)
npm install

# Build the control
npm run build
```

The `npm test` script runs the TypeScript compiler in `--noEmit` mode to perform a type check.
