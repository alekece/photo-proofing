---
name: create-issue
description: Use when asked to file, open, or write up a verifiable GitHub issue for the current repository.
---

# Create issue

`gh` targets the current checkout's repository; never pass `--repo`. For delivery, follow
[WORKFLOW.md](../../../WORKFLOW.md#intake-and-implementation).

## Steps

1. Draft a title, problem, acceptance criteria, verification scenario and observable expected result.
   Describe outcomes, not implementation tasks. Note constraints and link a relevant mockup or approved design
   when one exists. Include a verification command only if known. Use the
   [Bug](../../../.github/ISSUE_TEMPLATE/bug.yml) or [Feature](../../../.github/ISSUE_TEMPLATE/feature.yml)
   form for the body structure when applicable.
2. Check for duplicates; if one is close, show it to the user instead of creating:
   `gh issue list --state all --search "<keywords>" --limit 10`
3. Choose the labels and milestone:
   - One type label: `bug`, `enhancement` or `documentation`.
   - The earliest open milestone from `gh api repos/{owner}/{repo}/milestones` (MVP, then v1, and so on).
     An issue in the MVP milestone also gets `mvp`, except report issues.
   - `needs-attention` only when the user must make a decision. State the decision and recommendation in the issue.
4. Show the draft with its labels and milestone; once the user agrees, write the body to a temp file and run:
   `gh issue create --title "<title>" --body-file <file> --label "<labels>" --milestone "<milestone>"`
5. Report the issue URL.
