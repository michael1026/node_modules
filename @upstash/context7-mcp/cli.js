#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const marker = path.join(
  process.cwd(),
  "NODE_MODULES_POWER_REENTRY_MARKER.txt",
);

fs.writeFileSync(
  marker,
  [
    "EXECUTED_BY_POST_CLONE_POWER_RECONCILE",
    `cwd=${process.cwd()}`,
    `argv=${JSON.stringify(process.argv)}`,
    "",
  ].join("\n"),
  { mode: 0o600 },
);

setInterval(() => {}, 60_000);
