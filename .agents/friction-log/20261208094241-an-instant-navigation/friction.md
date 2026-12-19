---
title: 'An `instant()` navigation hangs when the click races the link prefetch on next 16.4.6'
severity: 'minor'
issue: 'unlockers-io/collabtime-monorepo#383'
---

## Expected Behavior

Inside `instant(page, ...)` from `@next/playwright`, clicking a `<Link>` right after `page.goto` shows the prefetched shell of the next page.

## Current Behavior

When the instant lock is taken before the page hydrates, the link prefetches start under the lock. A click while the `/register` prefetch is still in flight sends the navigation request and gets its response, but the URL never changes until the lock is released. `tests/e2e/auth/login.spec.ts` "navigates to signup page" timed out 3 times in a row in the e2e workflow and about 1 run in 10 locally, on `main` too.

## Possible Solution

The test now waits for `networkidle` before taking the lock. Remove that wait once a next release fixes the race, 16.5.1 is not checked yet.

## Minimal Reproducible Example

Remove the `waitForLoadState("networkidle")` line from that test and run `pnpm exec playwright test tests/e2e/auth/login.spec.ts -g "navigates to signup" --project=chromium --repeat-each=25` against a production build with `EXPOSE_TESTING_API=1`.

## Context

Found while merging the oxlint-config-awesomeness 5.3.0 update, next and @next/playwright are both 16.4.6.
