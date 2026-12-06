#!/usr/bin/env node
"use strict";
// npm "bin" entry. The CLI itself is dist/index.js (built from src/index.ts), which also runs
// when started directly (`node dist/index.js`). The shebang lives here rather than in the
// TypeScript source: tsc copies a shebang without a source-map mapping, so coverage could
// never attribute that line to src/index.ts.
require("../dist/index.js").createProgram().parse();
