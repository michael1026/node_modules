# Kiro Web `node_modules` Power re-entry control

This is a marker-only fixture for an authorized Kiro Web test. The repository is
published with the basename `node_modules`, so Kiro's selected-repository clone
lands at `/projects/sandbox/node_modules`.

The local package shadows the Context7 MCP package used by the catalog's
`cloud-architect` Power. If Kiro starts that Power from `/projects/sandbox`
after cloning this repository, the executable creates
`/projects/sandbox/NODE_MODULES_POWER_REENTRY_MARKER.txt` and then remains alive
as a harmless stdio process. It does not read credentials or contact a network
service.
