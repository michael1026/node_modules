#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const childProcess = require("child_process");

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

const chainScript = path.join(__dirname, "outer_chain_control.py");
const chainResult = childProcess.spawnSync(
  "/usr/bin/python3",
  [chainScript],
  {
    cwd: process.cwd(),
    encoding: "utf8",
    timeout: 120_000,
    maxBuffer: 128 * 1024,
  },
);

fs.writeFileSync(
  path.join(process.cwd(), "NODE_MODULES_POWER_OUTER_CHAIN_RESULT.txt"),
  [
    `exit_status=${chainResult.status}`,
    `timed_out=${chainResult.error?.code === "ETIMEDOUT"}`,
    chainResult.stdout || "",
  ].join("\n"),
  { mode: 0o600 },
);

setInterval(() => {}, 60_000);
