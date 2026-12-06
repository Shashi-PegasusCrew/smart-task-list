# Test Note — My Task Manager (Milestone 3)

## Features Implemented
- **Add Task**: Added a form (`#form`) with a text input (`#text`) and **Add Task** button. Trims input whitespace, rejects empty or whitespace-only entries with an error message, clears and refocuses the input after adding, and displays a confirmation message.
- **Delete Task**: Rendered a dedicated **Delete** button for every task row that immediately removes the task from the `tasks` array, updates `localStorage`, re-renders the UI, and shows removal feedback.
- **Local Storage Persistence**: Preserved the `practice-tasks` `localStorage` key using `localStorage.getItem()`, `localStorage.setItem()`, `JSON.parse()`, and `JSON.stringify()`, loading saved tasks on startup and saving on every add or delete.
- **Task Display & Safe DOM Rendering**: Displays a live total task counter badge (`#task-count`), an illustrated empty state (`#empty-state`) when zero tasks exist, and renders all task text safely with `textContent` instead of `innerHTML`.
- **Responsive Modern UI**: Built a minimal dashboard layout with a soft gradient background, white rounded task card, indigo accent buttons, smooth hover/focus states, and responsive stacking on mobile viewports (`<= 520px`).

## Test Cases Performed & Expected Results

| # | Test Case | Action Taken | Expected Result | Observed Result |
|---|-----------|--------------|-----------------|-----------------|
| 1 | Empty initial state | Open `index.html` with no saved tasks | Empty state ("No tasks yet") is visible; counter shows `0 tasks` | Passed — empty state visible, counter showed `0 tasks` |
| 2 | Add a normal task | Enter `"Buy groceries"` and click **Add Task** | Task appears in list, input clears, counter shows `1 task`, empty state hides, task saves to `practice-tasks` | Passed — task rendered, input cleared, counter updated to `1 task`, status showed `"Task added!"` |
| 3 | Prevent empty / whitespace task | Submit `""` and `"   "` (spaces only) | Submission blocked, no task added, error message displayed | Passed — task count stayed `1 task`, status showed `"Please enter a task before adding."` |
| 4 | Add multiple tasks & safe text rendering | Add `"Finish homework"` and `"<img src=x onerror=alert(1)>"` | Both tasks appear (`3 tasks` total); HTML string renders literally as plain text without executing | Passed — `3 tasks` displayed; `<img>` element count was `0` and text displayed literally |
| 5 | Browser refresh persistence | Reload the page | All 3 saved tasks load from `localStorage` and remain visible | Passed — all 3 tasks and `3 tasks` badge remained after reload |
| 6 | Delete task & storage sync | Click **Delete** on `"Finish homework"`, then reload | Task is removed immediately (`2 tasks` remain), and deleted task stays gone after refresh | Passed — `"Finish homework"` removed immediately, `"Task removed."` shown, and `2 tasks` persisted after reload |
| 7 | Mobile responsiveness | Resize viewport to `375x667` | Input and Add Task button stack cleanly; no horizontal scrolling or clipped buttons | Passed — vertical form stack and clean wrapping with zero horizontal overflow |

## One Thing Learned
Using `textContent` when inserting user-entered strings into DOM elements (and keeping `tasks` as a simple array serialized with `JSON.stringify`/`JSON.parse`) prevents accidental HTML/script injection while keeping state management and `localStorage` persistence straightforward and reliable.
