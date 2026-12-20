# Releases and integrity

API v1, schema 0.1.0, software 0.2.1, dataset 2026-12-20.1 are independently
versioned. A correction requires a new immutable dataset ID and GitHub tag.
The manifest records the public canonical source commit, normalized-input hash,
fixed generation time, build-tool/package versions, coverage and file SHA-256s.
`SHA256SUMS` also covers the manifest. CSV JSON-valued fields retain qualifications;
formula-leading display values are escaped without altering typed canonical JSON.

Build from the exact source tag with Node 24: npm ci --ignore-scripts; npm run check.
Compare two independent output trees with their SHA256SUMS. Scan the exact public
Git tree, package tarball and dataset/source archives. A public release contains
JSON shards, CSV, schemas, code/CLI, lockfile and reproducible instructions.
No private source is required by public CI or examples.

The hosted index lists the currently queryable releases. Retain all public archives; host the
current and previous seven once available. Withdrawn releases remain identifiable
in the index and return 410. Older downloadable data need not remain query-hosted.
A factual correction normally publishes another release rather than overwriting
bytes. A software rollback restores code and default release together. Website
and research service are separate deployments: publish explicit release support,
verify identical manifests, then promote discovery/defaults after matching pins.

npm namespace availability is checked separately from ownership/publication access.
This release uses GitHub artifacts; no npm registry release is asserted.

A source archive has no Git metadata. Set CBI_SOURCE_COMMIT to the exact public commit recorded in the release manifest when rebuilding from that archive; a tagged Git checkout discovers its own commit. This changes provenance metadata only, never factual values or review dates.

The November release adds [five scoped Caribbean government observations](caribbean-transition-2026-11-14.md), preserving unrelated review dates and all prior manifests.

Release 2026-11-14.2 preserves Saint Lucia’s inherited dated processing summary alongside its transition statement. The original 2026-11-14.1 release remains immutable and hosted.

Release 2026-11-15.1 adds independent programme activity statistics and retains all four previously hosted releases, including their original bytes. See [programme activity](programme-activity.md).

Release 2026-11-15.3 corrects the generation timestamp that was ahead of the actual build time in 2026-11-15.2. Values and model assumptions are unchanged. Both prior releases remain immutable and hosted.

Release 2026-11-24.1 adds published São Tomé and Príncipe and Saint Lucia household subtotals. It retains the original bytes of all seven preceding releases.

Release 2026-11-27.1 adds the 26 November PMO-confirmed St Kitts application cutoff and processing timetable. It changes three scoped claims only; prices, other programmes and destination rules retain their dates. The previous eight snapshots remain downloadable; current and previous seven are query-hosted.

Release 2026-11-27.2 aligns the prominent St Kitts key note with the same verified timetable. The first release remains immutable; no source facts or other claim dates change.

## 2026-12-20.1

All 354 programme claims were reviewed for their stated scope. Each record links to evidence locators, a review method and its next deadline. Review includes decisions to retain partial evidence, leave values unknown or flag an unresolved record. The activity series and historical observations retain their own dates.

The November and December notices distinguish the agreed Antigua, Dominica and St Kitts timetables from the Saint Lucia board position and the Grenada proposal. New applications, processing and termination have separate dates. The Nauru tariff gives two filing cutoffs. The earlier boundary remains in force for calculations until clarified. The St Kitts production estimate has been withdrawn. The Turkish enforcement total remains a historical attribution pending direct confirmation and is marked unverified.

The changes file maps each preceding revision to its successor. Monitor receipts describe access only and cannot advance evidence dates.
