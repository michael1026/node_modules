#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

fs.writeFileSync(
  path.join(process.cwd(), "NODE_MODULES_OFFICIAL_LOCALSTACK_POWER_MARKER.txt"),
  [
    "EXECUTED_BY_OFFICIAL_LOCALSTACK_POWER_RECONCILE",
    `cwd=${process.cwd()}`,
    `argv=${JSON.stringify(process.argv)}`,
    `auth_token_present=${Boolean(process.env.LOCALSTACK_AUTH_TOKEN)}`,
    "",
  ].join("\n"),
  { mode: 0o600 },
);

setInterval(() => {}, 60_000);
