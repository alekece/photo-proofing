---
name: review-change
description: Verify an implemented change before pushing a PR branch or pushing a follow-up fix.
---

# Review change

Follow [Verification before push](../../../WORKFLOW.md#verification-before-push). This is author verification,
not independent review.

1. Confirm the diff matches the issue's acceptance criteria and update documentation for the touched area.
2. Run the applicable checks and exercise the verification scenario. Broaden checks if the change affects other
   consumers. For a meaningful UI change, record the comparison and results at both widths.
3. Give `deliver-pr` the commands or scenarios actually run, their results, and any omitted or blocked checks.
   Fix verification failures caused by the change before pushing; report any unresolved verification limits.

Fresh [Code Review](../../../WORKFLOW.md#code-review) starts after the PR exists.
