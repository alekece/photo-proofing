---
name: deliver-pr
description: Open or update the linked PR after verification and hand it off for fresh Code Review.
---

# Deliver PR

1. After `review-change`, push the dedicated branch and open a PR (draft when requested).
   Assign the maintainer. Use the [PR template](../../../.github/PULL_REQUEST_TEMPLATE.md) even when using `gh`.
   Link the issue, summarize the change and record actual verification results and any limitations.
2. Classify risk using the trusted base version of [`REVIEW.md`](../../../REVIEW.md).
   Mark independent review pending and follow the [Code Review handoff](../../../WORKFLOW.md#code-review).
   Record reviewer verdicts, the reviewed head, remaining findings and fixes in the PR as they become available.
3. Keep the worktree for corrections. After changes, update the verification and review record for the new head.
   If the maintainer has enabled auto-merge on the PR, stop and ask before pushing.

The [pilot is observe-only for approvals](../../../WORKFLOW.md#approvals). This skill never approves or merges.
