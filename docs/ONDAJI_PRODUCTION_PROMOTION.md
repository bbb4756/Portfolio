# Ondaji approved release: promotion preparation

This branch prepares a release. It does not authorize main integration, a Production deploy, database writes, or R2 copies.

## Baseline and current blockers (2026-12-11)

- Approved Preview commit: `2562d352454e6bd25c23749dc17f86f07230b480`.
- Production/main commit: `9ee9a176d2ccc8dfd627c92ae1674856b18cc732`.
- Production deploy/rollback target: `6adeb2f70130d65dcf2fd82f` (record again immediately before a future release).
- Authenticated, read-only CMS GETs returned 0 Production records in all five collections. Public `/projects/ondaji` is 404. This is not just a presentation-guard problem.
- Preview contains 10 projects, 25 media records, 8 Engineering cases, 3 experience records, and 1 settings record (47 total). These are existing records, not newly authored release content.
- Production R2 HEAD checks returned 404 for all 15 proposed remote-media destinations. This does not inventory every object in the bucket.
- Netlify masks DATABASE_URL outside its runtime. Whether both environments use the same physical database could not be established. The configured CMS namespaces are different. Do not equate identical masked strings with identical databases.
- main → approved Preview already contains 24 commits / 40 changed files, including shared UI, the other product case stylesheet, schema additions, and Next.js 16.4.2 → 16.4.6. They are not new changes in this preparation branch. Review this entire integration diff before authorizing a merge; do not describe the eventual release as only this small patch.

## Chosen approach: A, reuse approved versioned presentation

| Option | Equality to approved Preview | Change/risk | Editing/operation |
| --- | --- | --- | --- |
| A: reuse JSON, components and styles | Exact reuse of the approved article body, media gallery, Slack example and chart | Small server-side presentation gate; existing CMS publication and project lookup remain | Approved body is code-managed, requiring a reviewed commit and deploy |
| B: migrate the full approved body into current CMS blocks | Existing renderer cannot express all chapter, evidence-insertion, related-case and editorial structures identically without extension | New block/editor work or renderer overhaul, content mapping and migration risk | More editable, but significantly beyond a safe release-preparation patch |

A is preferred for this release. It still requires CMS project/media records: it is not a JSON fixture fallback for a missing project. No production schema change is necessary for A. A later CMS editorial integration would be a separate task.

The historical `content/preview` and `lib/preview` paths are retained to avoid copies and unnecessary file moves. The authoritative manuscript stays in the existing JSON files. All six exact article slugs reuse `OndajiEngineeringCaseStudy`; unknown/other URLs continue through the existing published CMS renderer.

## Explicit Production opt-in

`isOndajiReleaseEnabled()` is server-side and does not change database namespaces or media-storage configuration.

| CMS_ENVIRONMENT | ONDAJI_APPROVED_RELEASE | Approved presentation |
| --- | --- | --- |
| preview | any/unset | Existing approved behavior |
| production | exactly `true` | Enabled |
| production | unset, `false`, other values | Existing CMS renderer |
| unknown/unset | any | Disabled |

The only new configuration is `ONDAJI_APPROVED_RELEASE=true`. It must be available to Netlify Functions as well as builds. Do not set it only in `netlify.toml` build variables. Environment-variable updates require a new deploy. Keep `CMS_ENVIRONMENT=production`, the existing Production DATABASE_URL, OAuth app, session key, administrator policy and Production R2 configuration. Never copy Preview secrets or switch Production to the preview namespace to make pages appear.

### CMS priority and publication

- The Ondaji project must exist and pass existing published/admin-draft access checks before the approved project renderer runs. Missing records still return 404.
- Project name, identity, SEO, hero showcase and navigation still depend on the CMS project/media records. The approved manuscript supplies its existing role/period/stack and body overrides.
- The six approved Engineering articles are explicitly published code content when the release gate is enabled. Their title/summary metadata use the same article source. They do not require six newly duplicated CMS records.
- With the gate on, an existing CMS record at one of those six exact slugs does not override the approved code article. Editing that CMS body or changing its status does not unpublish the code article. A release/code change is required. This priority already applies in Preview and is intentionally opt-in in Production.
- Other CMS records, including `sentry-frontend-observability`, retain their existing publication filtering and renderer. The separate Sentry automation article does not replace the observability record.
- The FSD draft at `/engineering/fsd-refactor` stays a draft. The approved article has the distinct `/engineering/member-profile-fsd-improvement` URL; it does not publish that draft record.
- Existing admin CRUD, authentication, relation validation and database functions are unchanged. Unchanged CRUD does not mean every code-managed sentence is editable in the admin.

## Data/media plan requiring separate approval

Do not run migration during this preparation task.

1. Re-export both authenticated CMS environments immediately before migration. Store encrypted/restricted backups outside Git and record IDs, statuses, versions and hashes. Confirm Production has not changed since the empty baseline.
2. Agree on the exact data scope. Full Preview navigation/Home equality currently depends on existing site settings and the other published projects, not only the Ondaji body. A full snapshot would be 47 existing records, retaining draft/archived/published states; this broader Production initialization needs explicit approval. A narrower Ondaji-only import cannot be claimed equal for Home, pagination or the Engineering listing without separately resolving those dependencies.
3. Derive a media manifest from approved records, including file, poster, storage/history references. Copy only approved objects to the Production bucket under agreed destination keys. Check source and destination bytes/checksums, MIME, ranges, public playback and CSP. Do not delete or overwrite any existing destination. HEAD 404 is only a dry-run observation, not a successful copy.
4. For R2-backed records, map file/poster URLs and storage keys to the Production origin/prefix, preserving binary content, aspect ratio and presentation order. Keep repository `/media/ondaji-evidence/*` paths unchanged; they ship with the code. Do not permanently serve Production assets from the Preview bucket just to pass equality checks.
5. Validate the record graph and schemas against the export before writes. Preserve IDs/slugs/statuses. Existing ID or slug collisions must abort for review. Use a transaction and parameterized INSERTs into the production namespace; no blanket reset, DELETE, TRUNCATE, or overwrite-by-upsert. Physical database separation is unverified, so do not assume cross-environment SQL SELECT is possible.
6. Read back all approved records and hashes, then test a non-Production candidate against the migrated data/media arrangement. Actual Production storage/OAuth/write integration must not be marked PASS based on local fixtures.

## Validation performed by this preparation branch

- Gate contract: explicit Production opt-in, fail-closed unknown settings, six unchanged article payloads, unrelated URL fallback.
- TypeScript, ESLint, production build.
- Live Preview versus local candidate DOM/text/metadata/media-order/type/color comparisons at 375×812, 390×844, 768×1024, 1440×900 and 1920×1080.
- Local candidate uses NODE_ENV=production and CMS_ENVIRONMENT=production with a disposable PGlite copy of real Preview records. A local Neon-compatible read-only transport supplies those records; it is not a direct remote Production PostgreSQL integration test. The Preview media origin is allowed only in this local comparison configuration. The real Production CSP and R2 origin have not been changed.
- The observed empty Production dataset was also simulated: Ondaji remains 404 even with the gate on, proving the project lookup was not bypassed.
- Original Production and approved Preview remain unchanged. Full evidence and per-check limitations are in the delivered QA bundle.

## Future deployment sequence (not executed)

1. Obtain approval for the full main → candidate integration diff and for the exact data/media migration scope. Record a fresh deploy/commit/DB/media backup. Resolve the data/media blockers above and re-run actual isolated integration QA.
2. Prepare a reviewed PR from this release branch into main. Do not merge until approval. Keep the current Production deploy pinned/locked while staging the approved data/config changes so an automatic Git deployment cannot expose a partial release. If the available plan/workflow cannot safely hold automatic publishing, agree on an alternate deployment window before proceeding.
3. Keep existing Production secrets. After approval, set only the new `ONDAJI_APPROVED_RELEASE=true` for builds/functions and apply approved media/data changes in the agreed staging order. Do not change OAuth callback/domain or database namespace.
4. Merge the reviewed code only after approval, trigger/build the Production candidate without publishing it, check the built commit and runtime configuration, then publish that approved Netlify deploy. Do not run an unreviewed CLI `--prod` deploy.
5. Check Home → Ondaji, Projects → Ondaji, six Engineering URLs, Notion target/rel, Sentry ↔ Harness, chart, Slack example, metadata, media playback, keyboard/motion, admin login and previously public routes. Record the actual deploy SHA and public URL. Actual authenticated CRUD requires a separately agreed disposable record and cleanup plan.

## Rollback plan

- Netlify: republish the recorded previous successful deploy from Deploys. Confirm its SHA and public routes. Check whether automatic publishing must remain paused to prevent immediate redeployment of the candidate.
- Code: revert the release/integration commit through a reviewed PR; do not force-reset or directly push main. A prior deployment restore and Git revert are separate actions.
- Configuration: restore the saved Production environment configuration, including removal/disablement of the opt-in flag, then rebuild if needed. A Netlify deploy rollback does not restore environment values automatically.
- Data: a code rollback does not remove imported records. Restore only from the approved data backup or reverse only the exact newly inserted IDs after checking versions and intervening administrator edits. If edits exist, stop for reconciliation; never restore by blindly deleting all Production records.
- Media: leave original objects intact. Retain newly copied objects while rollback is assessed; deletion requires its own approved manifest. Do not delete existing Production media.
- Recheck published routes, images/video, settings, admin authentication and a read-only CMS inventory after rollback.

## Release decision

**② Resolve remaining prerequisites before requesting Production deployment approval.**

The presentation code is prepared. Actual Production parity is blocked by empty CMS data, missing proposed R2 assets, the earlier 40-file integration scope, and unperformed remote integration QA. Main merge and Production deployment are not approved by this preparation.
