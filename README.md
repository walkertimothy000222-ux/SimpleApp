# SimpleApp

> One-sentence pitch: **TODO: what SimpleApp does and who it's for.**

This README is the source of truth for the project. Read it before starting any task, and update it when something changes. Keep it short enough to actually be read.

## 1. Purpose

- **Problem:** TODO: what pain does this solve?
- **Users:** TODO: who uses it?
- **Success looks like:** TODO: one or two measurable outcomes (e.g. "a user can do X in under 30 seconds").

## 2. Scope

**In scope (v1)**

- TODO: the smallest set of features that makes the app useful
- TODO
- TODO

**Out of scope (for now)**

- Anything not listed above. If an idea isn't in "In scope," it goes in the Parking Lot (section 9), not in the code.
- Accounts, payments, admin panels, and settings screens unless v1 explicitly needs them.

## 3. Stack and structure

| Area | Choice | Notes |
|------|--------|-------|
| Language / framework | TODO | Pick one and stick with it |
| Data storage | TODO | Start with the simplest thing that works |
| Hosting | TODO | |
| Testing | TODO | |

Planned layout (adjust once the stack is chosen):

```
simpleapp/
├── README.md        # this file
├── src/             # application code
├── tests/           # automated tests
└── docs/            # longer notes, only if needed
```

## 4. Getting started

TODO: fill in once the stack exists. Target: a new contributor can run the app in 5 commands or fewer.

```
# install
# run
# test
```

## 5. Working agreements

These keep work focused and reviewable.

1. **One task at a time.** Finish or deliberately shelve the current task before starting another.
2. **Small changes.** Prefer commits and PRs that do one thing and can be reviewed in a few minutes.
3. **Simple first.** Choose the boring, obvious solution. Add complexity only when a real problem demands it.
4. **No surprise scope.** Don't add features, dependencies, or refactors that weren't asked for. Suggest them in the Parking Lot instead.
5. **Ask when it matters.** If a decision is hard to undo or could reasonably go two ways, ask. If it's cheap to change later, decide, note it in the Decision Log, and move on.
6. **Keep it working.** The main branch should always run. Don't leave it broken at the end of a session.
7. **Leave notes.** After meaningful work, update Status (section 8) so the next session can pick up cold.

## 6. Definition of done

A task is done when:

- [ ] It does what the task described, nothing more
- [ ] The app still runs and existing tests pass
- [ ] New behavior has a test, or a note on why not
- [ ] README sections affected (setup, structure, decisions, status) are updated
- [ ] The change is committed with a clear message

## 7. When it gets difficult

Hard problems are normal. Use this routine instead of thrashing.

**Stuck for more than ~20 minutes, or the same fix has failed twice:**

1. **Stop and restate the problem** in one or two sentences: what should happen, what actually happens.
2. **Shrink it.** Reproduce the issue in the smallest possible case. Remove everything unrelated.
3. **Check assumptions.** Read the actual error message, the actual file, the actual docs. Don't guess from memory.
4. **Change one thing at a time**, and note what each change did.
5. **Try a different angle** if two approaches have failed: a simpler design, an existing library, or cutting the feature down.
6. **Escalate with a summary**: what you tried, what you learned, and two or three options with trade-offs. Don't just say "it's broken."

**Warning signs you're off track:**

- The fix is getting bigger than the original task
- You're editing files unrelated to the task
- You're adding workarounds on top of workarounds
- You can't explain in one sentence why the current change should work

When you see these, revert to the last working state, then go back to step 1.

**It's always okay to:**

- Cut scope to ship something smaller that works
- Leave a clear TODO with a note instead of a half-fix
- Say "I don't know yet" and propose how to find out

## 8. Status

**Current focus:** Project setup (README, stack decision, skeleton)

| Item | State |
|------|-------|
| Define purpose and scope (sections 1-2) | Not started |
| Choose stack | Not started |
| Project skeleton and run instructions | Not started |
| First feature | Not started |

_Last updated: 2026-12-08_

## 9. Parking lot

Ideas and "someday" items. Not commitments.

- (empty)

## 10. Decision log

Record choices that someone might later ask "why did we do it this way?"

| Date | Decision | Reason |
|------|----------|--------|
| 2026-12-08 | Start from an empty repo with a README-first approach | Keeps goals and scope written down before code exists |

## 11. Open questions

- What does SimpleApp do, and for whom?
- Web, mobile, desktop, or CLI?
- Which language/framework should it use?
- Does it need user accounts or stored data in v1?
