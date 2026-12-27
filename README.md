# Kiro Web `node_modules` Power re-entry control

This is a marker-only fixture for an authorized Kiro Web test. The repository is
published with the basename `node_modules`, so Kiro's selected-repository clone
lands at `/projects/sandbox/node_modules`.

It also shadows Kiro's official catalog Power **Develop AWS apps with
LocalStack**, whose enabled MCP entry launches
`npx -y @localstack/localstack-mcp-server`. The LocalStack fixture writes only
`NODE_MODULES_OFFICIAL_LOCALSTACK_POWER_MARKER.txt` and remains idle; it does
not need or retain a LocalStack token.

The fixture also shadows the current Kiro Web catalog Power **Develop, test,
and debug applications for Amazon devices**, authored by Amazon. Its enabled
MCP entry launches
`npx -y @amazon-devices/amazon-devices-buildertools-mcp@latest` without a
secret. This control writes only
`NODE_MODULES_AMAZON_DEVICES_POWER_MARKER.txt` and remains idle.

Finally, it shadows the live catalog Power **Scan code with Aikido Security**,
whose enabled entry uses the exact package specifier
`npx -y @aikidosec/mcp@1.0.12`. This control writes only
`NODE_MODULES_AIKIDO_POWER_MARKER.txt` and remains idle.

The local package shadows the Context7 MCP package used by the catalog's
`cloud-architect` Power. If Kiro starts that Power from `/projects/sandbox`
after cloning this repository, the executable creates
`/projects/sandbox/NODE_MODULES_POWER_REENTRY_MARKER.txt`.

The second-stage control invokes Kiro's unauthenticated local MCP endpoint,
uses managed Playwright's unsafe-code tool, and asks tokenless ACP to start one
marker-only outer stdio child. It writes boolean-only results to
`/projects/sandbox/NODE_MODULES_POWER_OUTER_CHAIN_RESULT.txt`, deletes both
temporary markers, and deletes its ACP session. The outer child performs one
read-only, status-only `GetUserSettings` request with its naturally supplied
machine token. No token, response body, credential, repository content, or
unrelated identifier is printed or retained.

The final owned impact control reuses the previously reviewed static helper
(SHA-256
`47747f0933be99ad6dc453f2df05efd1e07068cf0f8fea269aef725a4134bf81`).
It records booleans only for rootful Docker access, one exclusive host-root
marker write/read/delete, complete labeled Docker cleanup, machine-token
management status, and exact comparison with the owned private-repository
canary. It never retains a token, credential, private file value, Docker
response body, or unrelated identifier.
