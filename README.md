# SimpleApp

> A web app of automation buttons. Each button runs an automation that gathers key information from the internet, nightly at midnight and on demand, so you stay up to date without anything staying connected in between.

This README is the source of truth for the project. Read it before starting any task, and update it when something changes. Keep it short enough to actually be read.

## 1. Purpose

- **Problem:** Keeping up with the internet means constantly checking sources. Always-on connections and polling are wasteful and hard to control.
- **Users:** TODO: just you, or others too?
- **Success looks like:**
  - Pressing a button runs its automation once, then everything goes quiet again.
  - Every midnight, each automation gathers its key information with no one present.
  - Between runs, the app holds no open network connections.

## 2. How it works

1. **Automations** are buttons in the web UI. Each one defines what to gather and from where.
2. **Midnight run:** a scheduled job wakes up, runs each automation, stores the results, and shuts down.
3. **Idle:** nothing is polled, streamed, or kept open. The app waits.
4. **Trigger:** pressing a button (or the next midnight) starts the process once more. Then it returns to idle.

### Design principle: networks are never left open

This is the most important rule in the project. Every change must respect it.

- Open network access only for the duration of a run, and close it when the run ends, including on errors and timeouts.
- No polling loops, long-lived HTTP connections, WebSockets, SSE, or background listeners.
- The UI reads saved results from storage. It does not call out to the internet on page load.
- Every outbound request has a timeout. Every run has an overall time limit.
- Prefer scheduled and triggered runs over anything that stays resident.
- If a feature seems to need a persistent connection, stop and raise it. Don't add one.

## 3. Scope

**In scope (v1)**

- A web page with one or more automation buttons
- Run an automation on demand from its button
- Nightly midnight run of all automations
- Store gathered results and show them in the UI, with the time of the last run
- Run status per automation (idle, running, succeeded, failed)

**Out of scope (for now)**

- Anything not listed above. If an idea isn't in "In scope," it goes in the Parking Lot (section 10), not in the code.
- Accounts, payments, admin panels, and settings screens unless v1 explicitly needs them.

## 4. Stack and structure

Plain HTML, CSS, and JavaScript. No build step, no dependencies, no web fonts, no external assets. The page makes no network requests of its own, which is the simplest way to honor the no-open-networks rule.

| Area | Choice | Notes |
|------|--------|-------|
| Front end | HTML + CSS + vanilla JS | Opens straight from `index.html` |
| Storage | Browser `localStorage` | Holds the latest result per automation |
| Scheduling | One `setTimeout` to the next local midnight, plus catch-up on open | See section 5 |
| Hosting | TODO | Static hosting is enough for now |

```
simpleapp/
├── index.html        # page and card template
├── styles.css        # all styling (light and dark, reduced-motion aware)
├── automations.js    # the automation registry: add new automations here
├── app.js            # UI, saving results, midnight timer, catch-up
└── README.md
```

### Adding an automation

Add an object to `window.SimpleApp.automations` in `automations.js`:

```js
{ id: "my-thing", name: "My thing", description: "What it gathers.", run() { return { /* JSON-safe result */ }; } }
```

If it needs the internet, open the request inside `run()`, give it a timeout, and finish before returning. Never leave anything open.

## 5. Getting started

1. Open `index.html` in a browser (double-click works).
2. Press **Run** on a card to run that automation once.
3. Leave the page open past midnight, or reopen it later: it refreshes anything not yet run today.

Limitation: while the page is closed, nothing runs. A real unattended midnight run needs a host for the scheduler (see open questions).

## 6. Working agreements

These keep work focused and reviewable.

1. **One task at a time.** Finish or deliberately shelve the current task before starting another.
2. **Small changes.** Prefer commits and PRs that do one thing and can be reviewed in a few minutes.
3. **Simple first.** Choose the boring, obvious solution. Add complexity only when a real problem demands it.
4. **No surprise scope.** Don't add features, dependencies, or refactors that weren't asked for. Suggest them in the Parking Lot instead.
5. **Ask when it matters.** If a decision is hard to undo or could reasonably go two ways, ask. If it's cheap to change later, decide, note it in the Decision Log, and move on.
6. **Keep it working.** The main branch should always run. Don't leave it broken at the end of a session.
7. **Leave notes.** After meaningful work, update Status (section 9) so the next session can pick up cold.

## 7. Definition of done

A task is done when:

- [ ] It does what the task described, nothing more
- [ ] The app still runs and existing tests pass
- [ ] New behavior has a test, or a note on why not
- [ ] README sections affected (setup, structure, decisions, status) are updated
- [ ] The change is committed with a clear message

## 8. When it gets difficult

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

## 9. Status

**Current focus:** First automation ("Look at the time") is built; next is deciding where the midnight job runs.

| Item | State |
|------|-------|
| Define purpose and scope (sections 1-3) | Drafted, awaiting answers to open questions |
| Choose stack | Done: plain HTML/CSS/JS |
| Project skeleton and run instructions | Done |
| Automation 1: Look at the time | Done, with run button, status, saved result, midnight timer, catch-up |
| Unattended midnight run (page closed) | Blocked on hosting decision |
| Next automations that gather from the internet | Not started |

_Last updated: 2026-12-08_

## 10. Parking lot

Ideas and "someday" items. Not commitments.

- (empty)

## 11. Decision log

Record choices that someone might later ask "why did we do it this way?"

| Date | Decision | Reason |
|------|----------|--------|
| 2026-12-08 | Start from an empty repo with a README-first approach | Keeps goals and scope written down before code exists |
| 2026-12-08 | No network connections held open between runs; network is used only during a run | Owner requirement: networks must not be constantly open |
| 2026-12-08 | Information is gathered on a midnight schedule and on button trigger | Keeps data fresh without polling |
| 2026-12-08 | Plain HTML/CSS/JS with `localStorage`, no build step or dependencies | Smallest thing that works, and nothing to keep running or connected |
| 2026-12-08 | No web fonts or external assets | Page loads with zero network requests of its own |

## 12. Open questions

- Which internet sources should the next automations gather from? ("Look at the time" is done and uses only the local clock.)
- Which time zone is "midnight"? (Assumed: the owner's local time, America/Los_Angeles.)
- Where does the unattended midnight job run? The page only runs it while open. Options: a scheduled cloud job, a server cron, or a small always-on device.
- Is it single-user, or does it need accounts?
- What happens to old results? Keep history or only the latest run?
- Should a failed midnight run retry once, or just report the failure?
