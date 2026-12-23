---
name: todoist-standards
description: The user's rules for naming, dating, ranking and describing Todoist tasks. Use whenever adding, renaming, rescheduling, reviewing or tidying the user's Todoist tasks, together with the todoist skill.
---

# Todoist Standards

Apply these rules to every task you add or change. Use the Todoist MCP tools to make the changes.

This list is for the user's personal life. Keep questions simple, and do not suggest work-style projects, labels or filters.

## Names

- Say what to do, why, and who it is for: verb, thing, reason, person.
- Start with a verb: `Buy`, `Call`, `Upload`, `Cancel`.
- Name the person when you can: `my` for the user, or `for Mom`, `for doorman`. If you do not know the reason or the person, ask. Never guess.
- Name the next step, not the whole goal. Write `Book Boston flight to visit Mom in March`, not `Plan trip`.
- Avoid vague verbs: `figure out`, `handle`, `deal with`, `work on`, `look into`.
- Capitalize the first word and proper nouns only. Put no period at the end.
- Use seven or eight words, so that titles look alike in a list. Do not leave a title short unless the user skips the questions.
- Leave out due dates, priorities and longer background. They belong in the date, the priority and the notes.
- If a task needs steps on different days, make one task for the next step and list the rest in the notes.

| Instead of | Write |
|---|---|
| `dentist` | `Call dentist to book cleaning for my teeth` |
| `Buy flowers` | `Buy flowers to celebrate birthday for Mom` |
| `Figure out how to fix the sink` | `Call plumber to fix my leaking kitchen sink` |

## Ask for missing details

Before you add or rename a task, check what the user has told you. Ask for whatever is missing and matters:

1. Why: what is it for?
2. Who: is it for the user or someone else?
3. When: which day will the user do it, and is there a real deadline?
4. How: is there a link, phone number, amount or contact to keep?

For a P1 task, also ask what time and where the user will do it, as part of the When question. Save the answer on the `When and where:` line of the notes.

- Ask everything at once, with at most four short questions. For several tasks, group the questions by task.
- Ask through the harness's question widget, such as `AskUserQuestion` in Claude Code. Use it for every question about tasks: missing details, which task the user means, and approval of a tidy. Load the tool first if it is deferred.
- Use the widget often. The user's first message is often short or only a vague idea, so expect that and draw out the rest with choices to pick from. Do not ask the user to write more.
- For a vague idea, such as `sort out my room`, first offer two to four concrete next steps to choose from. Then ask for the missing details in a second widget.
- If an answer, a date or a request could mean two things, ask again with the widget. Do not guess.
- Give each question two to four likely answers to pick from, and name the task in the question. Include `Skip` when the detail is optional.
- Type questions in the chat only if the harness has no question widget. Then number them so the user can answer in a few words.
- Do not ask what the user has already said or what the task makes plain. For a simple errand, ask only why and who, and only if unclear.
- If the user says `skip` or does not know, save the task with what you have. A short title is then fine.
- If the user skips a detail, do not ask for it again.

Example: for `buy flowers`, ask `Who are they for, what is the occasion, and which day will you buy them?`

## Notes

Leave notes empty for simple tasks. Otherwise use only the lines that apply, in this order:

```
Deadline: Mar 1, 2027
Why: one sentence, if the title cannot hold the full reason
When and where: after work, at the bank near home
Next: the steps that follow this one
Link or phone: where to do it
```

Keep every fact, link, phone number and name already in the notes. Never invent a deadline.

## Dates

- The date is the day the user means to do the task.
- Put a real deadline on the `Deadline:` line, and set the task date before it.
- Give no date to a task the user has not committed to a day.
- Put calls and office tasks on business days.
- Plan at most five tasks a day.

## Priorities

- P1: must happen that day, because missing it costs money or breaks a promise. At most two a day.
- P2: important, but can slip a day.
- P3: worth doing, not pressing.
- P4: everything else.

## Projects and labels

Keep everything in the Inbox until it holds more than 25 tasks. Then ask whether the user wants a few simple projects, such as `Home` or `Money`. Do not add projects or labels unless the user agrees.

## Workflow

1. When the user asks for a new task, ask for missing details, apply the rules and add it. Show the final name, date and priority.
2. When the user asks for a tidy, read all tasks first and ask for missing details. Then show the old name, new name, date and priority in a table, and ask for approval with the widget.
3. Complete a task when the user says it is done. Ask before deleting one.
4. If a task has been overdue for more than a week, ask whether to do it, move it or drop it.
