# CBI Data

Current software **0.2.1**, dataset **2026-12-20.1**: [dated passport issuance and programme activity](docs/programme-activity.md). Nine read-only tools; 34 activity subjects and 72 observations, including explicit unknowns and attributed estimates. The retail legal dataset remains eleven programmes.

Dated, evidence-qualified investment citizenship research for eleven programmes.
The original public compilation is authoritative for its migrated CBI.me claims.
It includes **44 ordinary-passport policy lookup slots** for the UK, US, Canada
and Schengen short stays. These are qualified slots, not 44 unconditional waivers.
Every required programme field has evidence or an explicit incomplete state.

The compilation retains dated editorial reviews with partial verification;
it does not claim a newly completed legal audit. Conflicting Saint Lucia prices,
São Tomé adult-dependant issuance limits, US issuance exceptions and conditional
Canadian air eTA access remain explicit. Costs return exact known subtotals by
currency and a null comprehensive total. Eligibility and admission are separate.

The December review covers all 354 programme claims. See [release qualifications](docs/releases.md) for the current Caribbean timetables, Nauru filing conflict and dates of historical material. An earlier release added [Caribbean transition announcements](docs/caribbean-transition-2026-11-14.md): St Kitts remains open with limits during its negotiated wind-down; other country positions retain their stated scope.

## Reproduce a pinned release

Requires Node 24 LTS. No maintainer account, private repository or API key needed.

```sh
git clone --branch data-2026-12-20.1 https://github.com/heathermhuang/cbi-data.git
cd cbi-data
npm ci --ignore-scripts
npm run check
node examples/compare.mjs
node examples/travel-rule.mjs
node examples/mcp-client.mjs
```

Use the GitHub Release dataset archive and `SHA256SUMS` for static JSON/CSV.
The package tarball can be installed locally; npm registry publication is not
required. Never substitute an unversioned installer for the pinned example.

```sh
curl -fsS 'https://cbi.me/api/v1/travel-rules?passport=ATG&destination=CAN&release=2026-12-20.1'
curl -fsS 'https://cbi.me/api/v1/coverage?release=2026-12-20.1'
```

Remote MCP: `https://cbi.me/mcp` (Streamable HTTP, anonymous public reads).
Local MCP: `node /absolute/path/to/cbi-data/src/cli/stdio.mjs` after the pinned
checkout and build above. Stdout contains protocol messages only.

Nine tools: `list_programmes`, `get_programme`, `compare_programmes`,
`get_programme_costs`, `get_travel_rule`, `get_source`, `get_changes`, `get_coverage`, `get_programme_statistics`.
The hosted service also retains its four existing guide tools. The standalone
adapter has no private workspace tools, accounts, bindings or storage.

See [API](docs/api.md), [MCP](docs/mcp.md), [methodology](docs/methodology.md),
[coverage](docs/coverage.md), [maintenance](docs/maintenance.md),
[releases](docs/releases.md) and [contributing](CONTRIBUTING.md).

Original code MIT; original compilation CC BY 4.0. Linked sources retain rights.
