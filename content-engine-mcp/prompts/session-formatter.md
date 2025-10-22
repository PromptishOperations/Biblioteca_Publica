# Claude Code Session → Content Engine Format

## Your Mission
Transform your session logs into structured format for Content Engine capture.

## What to Extract

**File Operations:**
- Files created/edited with paths
- Key code changes
- Functions/features added

**Commands Executed:**
- All commands run
- Any errors encountered
- Build/deploy results

**User Interactions:**
- User's exact requests (quotes)
- Your responses
- Direction changes or pivots

**Emotional Arc:**
- How energy shifted (Excited→Frustrated→Relieved)
- Breakthrough moments
- Points of confusion or clarity

## Output Format

```
## Session: [Project Name]
**Date:** YYYY-MM-DD
**Duration:** [Xh Ym]
**Energy:** [Start Mood]→[End Mood]

### Timeline

**[HH:MM] - [Event Description]**
[Details of what happened]

**[HH:MM] - User Request**
"[Exact user quote]"

**[HH:MM] BREAKTHROUGH:**
[What clicked or was solved]

**[HH:MM] - [Next Event]**
[Continue chronologically...]

### Quotes
- "[User quote 1]"
- "[Your memorable response or observation]"
- "[User quote 2]"

### Technical Summary
- **Files Modified:** [list with paths]
- **Commands Run:** [list]
- **Errors Fixed:** [if any]
- **Features Added:** [list]

### Assessment Scores

**Comedy Potential (1-10):** X
- Frustrated user quotes?
- Funny mistakes or discoveries?
- Absurd technical problems?

**Technical Value (1-10):** X
- Useful debugging process?
- Reusable solutions?
- Good learning example?

**Business Impact (1-10):** X
- Client-relevant work?
- Revenue-generating activity?
- Strategic decisions?
```

## After Formatting

Call the capture_session tool in Claude Desktop Chat with:
- Your formatted content
- Project name
- Duration
- Scores
- Key quotes
- Energy arc

The session will be stored in Google Sheets for transformation.
