# Stately PR review action

Post state machine behavior changes and new findings to a GitHub pull request.
Requires a Stately Pro or Team API key and a checkout with full Git history.

<!-- Example derived from action.yml inputs, event fields, and GitHub permissions -->

```yaml
name: Stately PR review
on:
  pull_request:
    types: [opened, synchronize, reopened, ready_for_review]

permissions:
  contents: read
  pull-requests: write

jobs:
  review:
    if: github.event.pull_request.head.repo.full_name == github.repository && github.actor != 'dependabot[bot]'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803 # v6
        with:
          fetch-depth: 0
          persist-credentials: false
      - uses: statelyai/pr-review-action@v1
        with:
          stately-api-key: ${{ secrets.STATELY_API_KEY }}
```

Save the Stately API key as the repository secret `STATELY_API_KEY`. The
example runs on pull requests from the same repository because GitHub
withholds secrets and write permissions from untrusted pull requests.

<!-- Options from action.yml inputs -->

The action uses `github.token` to post and update its own review comment.
When supplying a custom `github-token`, set `comment-author` to that account's
login. Use `cli-version` to select a different Stately CLI release.
