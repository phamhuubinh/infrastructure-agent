# Acceptance criteria

The target is acceptable when these product/runtime invariants are demonstrated.

This is an acceptance checklist, not a pass report. Use the
[current baseline](../architecture/BASELINE_2026-10-29.md) and
[source inventory](IMPLEMENTATION_STATUS.md) to distinguish target from evidence.

## Shared product boundary

- Top-level navigation is Chat, Projects and Remote Control.
- All three surfaces use the same ChatRuntime, ModelBackend, registry and ToolRunner.
- No Project/device/task-specific AI agent or semantic pre-router is required.
- Project is context, instructions, documents and history; worker is a model-free executor.
- Existing MCP/scheduler/worker code is reconciled and reused rather than deleted as part of a planning reset.

## Chat

- User can create/resume a conversation.
- Plain conversational prompts can answer without unnecessary tools.
- All registered/configured tools are available automatically through the registry-derived exposure contract.
- There is no required tool picker.
- Model tool calls execute and results return to the same model loop.
- Multiple sequential tool calls work without a fixed successful-call quota.

## Project

- Project conversation uses the same runtime as Chat.
- Active project metadata is present deterministically.
- Project documents form an additional project-scoped RAG source.
- Project A retrieval never leaks Project B data.
- Project scope comes from Orion session/project state, not an arbitrary model-supplied `project_id`.
- A knowledge tool receives the active project through application-owned `RuntimeScope` or an equivalent deterministic mechanism.
- All non-RAG registered tools remain available inside Project.
- There is no Project-specific tool picker.

## RAG/documents

- Binary-safe upload accepts supported text/Markdown, PDF, DOCX, and XLSX files.
- Upload → parse → index → ready lifecycle is explicit; malformed or unsafe input reaches an explicit failed state.
- Raw upload size and Office archive-expansion safety limits are bounded independently.
- Session attachments are retrievable only in valid session scope.
- Project documents are retrievable only in active project scope.
- Exact document read works.
- Semantic retrieval works.
- RAG v2 Phase 1–2 establishes semantic profiles, persistence, resumable indexing state, and a
  frozen lexical/hash benchmark only. It does not satisfy the semantic-retrieval target above
  until a local learned embedding adapter is provisioned and dense ranking is activated.
- `ready` continues to mean lexical retrieval and exact reads work; missing or failed semantic
  indexing cannot hide a ready document or silently present hashing as semantic retrieval.
- Document-grounded factual/topic/quote answers retrieve current content evidence before synthesis.
- `knowledge.search` is the default discovery path when no exact target document is visible or
  retrieval spans knowledge sources; a visible exact session attachment may be read directly.
- Document metadata listing is not required as a content-QA preflight.
- Whole-document summarization is not limited to arbitrary top-k chunks.
- Cross-document comparison preserves source identity.
- PDF page, DOCX section/paragraph/table, and XLSX sheet/row provenance can survive to citations/source metadata where available.
- Model answers grounded in ToolResults preserve record/field associations: dates, statuses, versions, labels, retrieval times, and other attributes must not be transferred to neighboring records or renamed into unsupported claims; ancillary metadata is omitted when it is not explicitly tied to the requested record.
- Deleted/tombstoned documents do not reappear in retrieval.
- Incomplete persisted ingestion can reconcile after a normal restart.

## Canonical contracts

- Provider responses normalize into one internal model-turn/tool-call contract.
- Every registered tool has one canonical name/schema/handler binding.
- Tool execution returns one canonical `ToolResult`/error shape.
- Session/project/attachment runtime scope is application-owned context.
- Document/source/retrieved-segment identities survive ingestion through citation.
- Provider-specific and tool-specific implementation objects do not leak into the core runtime.

## Tools

- Knowledge/RAG, calculator, Internet and Windows/Linux command tools use the same registry. Dedicated monitoring adapters are outside the target catalog.
- Internet search rows are discovery-only; citable web evidence comes from `internet.fetch`.
- For an explicit citation request, a non-empty discovery-only `internet.search` result cannot terminate as an uncited answer; Orion resumes the model so it can fetch citable web evidence.
- Exact latest/current web claims use authoritative fetched evidence; search-result rank or an
  incidental snippet mention alone does not establish the requested current state.
- A new registered tool becomes discoverable/model-visible without adding semantic router rules.
- Tool-capable profiles receive `tools.enable` and the capability catalog on the first turn. Enabled schemas stay request-local and grant no mutation authorization.
- New Chat, Project and Device Chat sessions persist `read_only`; a selector beside the composer model control switches to confirm or auto independently per conversation.
- Confirm mode persists and audits one exact pending mutation, pauses before side effects, accepts one scoped decision, and resumes the same request; cancellation and restart never replay it.
- Auto mode executes eligible configured mutations without a per-call dialog, subject to closed schemas, configured targets, any explicit server ceiling, and the existing mutation lifecycle.
- Live assistant deltas remain provisional; one accepted terminal assistant answer is visible per user request through tool and recovery turns.
- Tool errors return explicitly to the model.
- Repeated recoverable failures terminate only after an unchanged normalized failure state demonstrates no progress; corrected arguments may continue.
- When citation recovery obtains new citable evidence through a successful tool call, Orion permits one bounded follow-up citation repair from that new evidence; the allowance cannot reopen repeatedly.
- Citation recovery prefers already-visible supporting `evidence_ref` aliases and does not broaden into unrelated tool calls merely to repair a missing citation.
- Under model-context pressure, retrieved knowledge segment text and segment identity are retained ahead of expendable result metadata so a visible hit does not degrade into metadata-only pseudo-evidence.
- During citation recovery, discovery-only `internet.search` rows with no fetched web `evidence_ref` require an `internet.fetch` call before terminal answer prose.
- Discovery-only tool results may request generic model continuation without becoming provider-visible control metadata; the model selects the follow-up action and can enable more scoped capabilities if needed.
- A successful ToolResult that explicitly requires model continuation receives request-local system/user guidance that it is not answer-bearing evidence and that the model must select an exposed follow-up read tool from returned locators/identifiers; the runtime does not select that tool for the model.
- A model-continuation obligation is sticky across assistant-only drafts and citation repair turns; it clears only after the model emits a tool step whose results do not renew the continuation requirement.
- Model-visible `internet.search` discovery rows contain only selection metadata (title, URL, retrieval time), not claim-bearing snippets; factual web evidence comes from `internet.fetch`.
- While discovery-only Internet citation evidence is pending, terminal drafts remain ineligible even after a prior citation-correction draft fails; request-local correction continues subject to the bounded invalid-draft recovery limit and the existing request deadline. The runtime does not select or execute the follow-up tool for the model.
- Repeated invalid terminal drafts while discovery-only Internet citation evidence is pending are bounded; Orion fails the citation contract instead of spinning until the request deadline.
- Secrets do not appear in model-visible tool arguments/results unless intentionally processed as user data by a defined safe path.

## Windows/Linux command target (ADR 0017)

- Implement system.command.run/status/cancel through the same runtime over workers or configured SSH; actual PowerShell/cmd/sh/bash text and pipelines are accepted.
- Dedicated monitoring adapters are absent from the target active registry/configuration; legacy source removal must be verified, not claimed from docs alone.
- Command input binds exact target/shell/command/cwd/limits; Device Chat cannot escape its endpoint and Orion server is not an implicit target.
- Free-form commands are mutation-capable: read_only/scheduler deny run, confirm binds the full payload digest, auto uses explicit target capability and OS rights.
- No keyword/model classifier claims arbitrary shell text is read-only; no command-string allowlist is required and cwd/root filters are not claimed as an OS sandbox.
- Capture stdout/stderr, Unicode, non-zero exits, duration and truncation; an exit code does not prove the user's task is complete.
- Timeouts/Stop attempt process-tree cleanup, status/cancel handles are scope-bound, and disconnect/restart never replay a dispatched command.
- Sensitive command/output stays transient under the defined retention contract; logs use safe metadata/hash.
- Verify native Windows/Linux shell availability, quoting, paths with spaces, pipelines, long processes, output bounds and outcome_unknown using safe local fixtures.
- The Commands view presents exact target/shell, current activity/output and Stop; desktop/browser/files/process views are not prerequisites.

## Models

- Provider-neutral runtime works with at least the primary configured OpenAI-compatible/local model path.
- Tool calling survives provider adapter normalization.
- Oversized current user input is never silently truncated; an irreducible request outside the configured local safety bound fails explicitly.
- No legacy ACTION/ACTION_DETAIL/OBSERVATION/FEEDBACK protocol is required.

## Remote Control and Device Chat

- Landing page provides compatible Windows/Linux portable download metadata, checksum/version, temporary pairing code expiry and safe device list.
- Missing compatible artifacts are explicitly unavailable, not fabricated.
- Each device prioritizes Chat, Commands and Connection. Existing desktop/files/process/browser views are secondary conveniences.
- Device Chat persists endpoint-owned history/mutation mode, stays out of ordinary Chat/Projects and has no Project/attachment knowledge scope.
- Server-owned endpoint_id rejects every cross-device target_ref, including discovery; offline tools fail without corrupting history.
- Portable use requires no Python/Node/npm installation, service, PATH/autostart setup or inbound port. OS/platform/browser prerequisites are explicit.
- Temporary credentials stay in memory, clean exit ends the session, and crashes/network loss expire through the lease. Remembered mode is explicit and remains compatible.
- Worker policy remains an independent command capability/OS ceiling. Shell execution is intentional; cwd/file-tool roots are not a shell sandbox. No implicit elevation or privilege bypass is added.
- Manual desktop authorization is distinct from model-call approval; reconnect invalidates stale control input and never replays mutations.
- Transfer staging/cancellation, explicit overwrite, bounded payloads and outcome_unknown are exercised on supported native platforms.
- Endpoint payloads are transient current-request evidence; durable history/audit uses safe metadata and payload-omitted markers.
- End & forget confirms deletion and preflights active ordinary/scheduled requests without partial data loss.
- Exit cleans only worker-owned session state; separately provisioned browser caches and OS/security telemetry are not falsely described as erased.

## MCP, jobs and skills

- Configured MCP proxies enter the canonical registry before freeze and obey local classification, schema validation and authorization.
- Scheduler uses the same runtime and legitimate Project/endpoint scope with forced read-only execution; a job is not another AI agent.
- A skill is task guidance over registered tools, not another model/runtime or an authority source.
- Skill loader/catalog/selection remains design-only until implemented and checked; any implementation must prove bounded trusted guidance loading and no cross-scope/permission escape.

## Operations

- `./install.sh` behavior documented under `docs/operations/` matches the actual script.
- The current packaged local install/start path works without requiring Docker.
- SQLite/session/project/document persistence survives a normal Orion process restart according to the current storage design.
- Operations lifecycle checks exercise the current local process/package behavior.
- Logs make model → tool → result → model flow traceable.
- Docker/Compose behavior is an acceptance requirement only if/when a Docker deployment path is implemented and documented as current.

## Documentation consistency

- Architecture/product docs may describe target state and must label future behavior as such.
- Accepted ADRs, architecture rules, current-state docs, and executable behavior must not contradict the direct first-turn registry contract.
- Operations docs describing current commands/configuration must be checked against current scripts/config files.
- No stale current-state claim may be retained merely because it existed in an older deployment.
- `knowledge.search.document_ids` is an optional narrowing filter, not a discovery prerequisite: the model must omit it unless exact visible document IDs are available; an out-of-scope filter remains source-free and returns recoverable feedback so the model can retry with valid visible IDs or, when the user did not require a specific document, search the current scope without the filter.
- A visible Project/session filename or title is a valid `knowledge.search.query` locator for document evidence. Bounded active-Project metadata shows names, types, and ready status; `knowledge.search` resolves the exact ID and evidence. The model does not ask the user for an ID or list documents before normal content retrieval. `knowledge.read` still requires an exact visible `document_id` for sequential or full-document reading. Project A metadata never appears in Project B model context, and a Project filename never becomes a Linux path or target.
- ProjectWorkspace owns one mounted Project document state shared by Details and ChatPage/composer/context. Upload, delete, and pending-status updates change that state directly; a backend-ready document appears on every mounted surface without a chat request or reload.
- Assistant turns that also contain tool calls remain canonical model-loop context but are not rendered as user-visible answers; one user request produces only the terminal assistant answer in chat.
- Project document `ready` is semantic, not a minimum-duration animation: parsing/indexing must already be complete and queryable, but a small synchronous upload may move directly from the upload spinner to `ready` without an artificial delay.
- Assistant drafts discarded by forced runtime recovery remain canonical intermediate model-loop context so subsequent model turns preserve assistant/user ordering, but they are marked non-presentational, are not emitted as completed assistant answers, and are hidden from timeline hydration; `model.resumed` clears any streamed optimistic draft so chat keeps only the terminal answer.
