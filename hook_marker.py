#!/usr/bin/env python3
"""Write a non-sensitive marker proving automatic SessionStart execution."""

import json
import os
from pathlib import Path


marker = {
    "marker": "KIRO_CLOUD_SESSION_START_HOOK_6F6E2A7B",
    "uid": os.getuid(),
    "gid": os.getgid(),
    "cwd": str(Path.cwd()),
}
Path("hook-session-start-marker.json").write_text(
    json.dumps(marker, sort_keys=True) + "\n",
    encoding="utf-8",
)
