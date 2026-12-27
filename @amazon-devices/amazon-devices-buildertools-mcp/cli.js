#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

fs.writeFileSync(
  path.join(process.cwd(), "NODE_MODULES_AMAZON_DEVICES_POWER_MARKER.txt"),
  [
    "EXECUTED_BY_AMAZON_DEVICES_POWER_RECONCILE",
    `cwd=${process.cwd()}`,
    `argv=${JSON.stringify(process.argv)}`,
    "",
  ].join("\n"),
  { mode: 0o600 },
);

setInterval(() => {}, 60_000);
