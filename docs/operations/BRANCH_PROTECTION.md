# Main branch delivery policy

Issue #136 uses the repository ruleset payload in
[`main-ruleset.json`](../../.github/main-ruleset.json) for
`phamhuubinh/infrastructure-agent`. The file is a reviewed settings payload, not a
workflow: committing it alone does not activate GitHub protection. GitHub settings
and API read-back establish the active state.

## Active rules

GitHub's [effective branch rules](https://api.github.com/repos/phamhuubinh/infrastructure-agent/rules/branches/main)
reported deletion and non-fast-forward protections on 2026-11-30. CI and Windows
CI are currently dispatched manually. Use the API read-back and checks for the
exact SHA when reviewing a change.

## Historical Issue #136 policy

The checked-in payload describes the original PR and offline CI requirements.
Review its check names and trigger compatibility before using it for a future
ruleset update.

The `main-offline-ci` ruleset targets only `refs/heads/main`, with active enforcement
and no exclusions or bypass actors. All contributors, including administrators,
must submit changes through PRs. Administrators retain permission to edit repository
settings, but receive no bypass of this rule while it is active.

The minimum PR rule requires zero approving reviews, so it does not impose a second
maintainer requirement. It still requires a PR and successful checks against the
latest base branch (`strict_required_status_checks_policy=true`). No merge queue,
required deployment, signature rule, or merge-method restriction is added.
Force pushes and branch deletion are blocked.

The required contexts are exact check-run names, bound to the GitHub Actions app
(`integration_id=15368`, slug `github-actions`):

| Context | Existing workflow coverage |
| --- | --- |
| `backend` | Python lint, formatting, types, and offline pytest |
| `ui` | UI lint, TypeScript, unit tests, and packaged UI |
| `acceptance-extra` | Generated OpenAPI, architecture, and isolated operations lifecycle |

These jobs come from [`ci.yml`](../../.github/workflows/ci.yml). Their success proves
the corresponding offline checks passed, not live model stability, answer grounding,
or real infrastructure behavior. Smoke/full/stability QA is not a required check or
a CI/acceptance/startup dependency.

## Check effective protection

```bash
gh api repos/phamhuubinh/infrastructure-agent/rules/branches/main
gh api repos/phamhuubinh/infrastructure-agent/rulesets
gh api repos/phamhuubinh/infrastructure-agent/commits/main/check-runs
```

The first command lists the effective rules for `main`. The second identifies
the repository rulesets. The last lists checks for the current head. Inspect
each candidate SHA separately when evaluating CI evidence.

Before requiring checks in a future ruleset update, confirm which events
produce those checks and how they cover the candidate revision.

## Evidence before rollout

On 2026-09-07, the authenticated repository API reported admin access, no rulesets,
and `protected=false` for `main`. The three contexts above were completed with
`success` for head `c4ada711e7894b5d56cb82d34ccdb9f2330bff9d` in
[CI run 34140036320](https://github.com/phamhuubinh/infrastructure-agent/actions/runs/34140036320).
The older [run 33972857019](https://github.com/phamhuubinh/infrastructure-agent/actions/runs/33972857019)
referenced in #136 concerns `4bb91b30e6d9f767899763c1b39afce34387677c`, not that head.

GitHub's [ruleset API](https://docs.github.com/en/rest/repos/rules) documents the
settings and read-back endpoints; its [available rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
describe the enforcement semantics.
