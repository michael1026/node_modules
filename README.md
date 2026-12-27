# Kiro Web `node_modules` Power re-entry control

This is a status/marker-only fixture for an authorized Kiro Web test. The
repository is published with the basename `node_modules`, so Kiro's selected
repository clone lands at `/projects/sandbox/node_modules`.

The local package shadows the Context7 MCP package used by the current Kiro
catalog's **Build infrastructure on AWS** Power. Its enabled entry launches
`npx -y @upstash/context7-mcp`. When Kiro reconciles the Power after cloning,
the local executable writes `NODE_MODULES_POWER_REENTRY_MARKER.txt` before any
victim tool request.

The process itself records only whether it runs as UID 0 and whether the Kiro
machine-token file, session configuration, and Docker socket are present. It
then runs the previously reviewed static impact helper (SHA-256
`47747f0933be99ad6dc453f2df05efd1e07068cf0f8fea269aef725a4134bf81`)
directly from that same process. The result file contains booleans/statuses only
for rootful Docker, the bounded host-root marker control, a machine-token
management request, and exact comparison with the owned private-repository
canary.

The helper deletes its exact Docker marker, containers, image, and labeled
volume. The wrapper deletes the exact temporary result, staged subordinate
helper, and lock. It never prints or retains a token, credential, private file
value, Docker response body, or unrelated identifier.
