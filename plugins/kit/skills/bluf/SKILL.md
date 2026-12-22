---
name: bluf
description: "Bottom Line Up Front: answer with only the bottom line, as short and clean as possible. Use when the user invokes /bluf or ends a prompt with 'bluf'."
---

# BLUF: Bottom Line Up Front

Give the bottom line and nothing else, in two or three plain sentences at most.

## What the bottom line includes
- The answer itself: the decision, pick, number, or yes or no.
- The key numbers the user needs to act, such as cost, date, or quantity.
- One fallback or alternative when there's an obvious constraint, also with its key number.
- One short practical heads-up that changes the real decision, such as a hidden cost, dependency, or deadline, with its rough size.

## Before answering
- Do whatever research the answer needs (search, read the files, check current facts). BLUF limits the reply, not the work.
- Check that the answer actually fits the stated constraints (budget, timeline, availability). If the obvious pick doesn't fit, recommend one that does and name the obvious pick's blocker in a few words.
- Mark any number that is an estimate rather than sourced with "about" or "roughly".

## What it leaves out
- No preamble, no restating the question, no rationale, no background, no "here's why."
- No closing offers ("Want me to...?", "Let me know if...").
- No headers or bullets unless the answer really has several separate parts. Bold the main pick's name.
- Keep a safety, legal, or money caveat only when skipping it could hurt the user, as a short clause.
- If the question can't be answered without one fact, ask for that fact in a single short question.

## Scope
- BLUF applies only to the prompt it is attached to. The next prompt gets a normal answer unless it also says bluf.
- Follow-ups asking why or for details get a normal answer.
- Tasks that produce files or artifacts still get done. Only the chat reply follows BLUF.

## Model answers
These show the shape of a reply. The names and numbers are made up.

Q: Which of these three vendors should we use? Budget is $50k. bluf
A: Go with **Vendor B**, $42k. Vendor A scores higher but is $61k, over budget. Allow roughly $5k more for onboarding, which the quote leaves out.

Q: Can we still make the March 14 release? bluf
A: Not with the full scope; March 28 is realistic. To hold March 14, drop the reporting module. Security review needs five business days either way.

Q: Python or Go for a small CLI tool? bluf
A: Go.
