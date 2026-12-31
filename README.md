<div align="center">

<img src="banner%20(1).svg" alt="BriefReady: vague request in, clear brief out" width="100%">

![React](https://img.shields.io/badge/REACT-APP-61DAFB?style=for-the-badge&logo=react) ![TypeScript](https://img.shields.io/badge/TYPESCRIPT-STRICT-3178C6?style=for-the-badge&logo=typescript&logoColor=white) ![Gemini](https://img.shields.io/badge/GOOGLE-GEMINI-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)

[🎯 Overview](#-the-story) • [✨ Demo](#-see-it-work) • [🔒 Evidence lock](#-what-makes-it-different-the-evidence-lock) • [🚀 Run it](#-run-it)

**Team ScopeSquad** · Ritu Yadav · Arya Jha · CodeOfDuty Hackathon

 🔗 **Live app:** https://briefready-three-blush.vercel.app

</div>

## 📖 The story

| 😵 Problem | 🔍 Approach | ✅ Outcome |
|:---:|:---:|:---:|
| Requests leave out key details | Check every point against the client's words | A brief that shows what still needs an answer |

<div align="center"><img src="stats.svg" alt="3 labels, 9 decisions, at most 7 questions, 6 tests" width="100%"></div>

## The problem
> “Build a modern website quickly.”

How many pages? Who writes the content? What date is “quickly”? When a builder guesses, the client gets something they did not expect.

## Our answer
Paste one request. BriefReady sorts it into three honest labels:

| Label | Meaning |
|---|---|
| 🟢 **Confirmed** | Stated in the request, with the client’s exact words |
| 🟠 **Unclear** | Vague or contradictory, with a question to ask |
| 🔴 **Missing** | A key decision nobody mentioned |

## ✨ See it work
**The client writes:**
> Need a simple website for my bakery ASAP, with our menu and a way to order. I will send the photos.

**BriefReady answers:**

| | Point | Why |
|---|---|---|
| 🟢 | Show the menu | “with our menu” |
| 🟢 | Client sends photos | “I will send the photos” |
| 🟠 | Ordering method | “a way to order”: phone, form or payment? |
| 🟠 | Deadline | “ASAP”: which date? |
| 🔴 | Budget | Never mentioned |

_Illustrative sample, the same one behind the **Show a sample result** button._

## Try it in 30 seconds
1. Open the app and press **Show a sample result**.
2. Click any highlighted quote to see it in the original request.
3. Edit the brief and press **Copy questions**.

## 🔒 What makes it different: the evidence lock
AI can sound sure about things the client never said. So we do not simply trust it.

```mermaid
flowchart LR
  A[Pasted request] --> B[Serverless function]
  B --> C[Gemini: structured JSON]
  C --> D[Zod: valid shape?]
  D --> E{Quote and numbers<br/>in the request?}
  E -- yes --> F[Review screen]
  E -- no --> G[Left out, shown for manual check]
```

## Technical decisions
| Decision | Why |
|---|---|
| Quote check in code | A rule we can test, not a promise in a prompt |
| Fixed list of 9 decisions | “Missing” does not depend on what the AI remembers |
| API key only on the server | It never reaches the browser |
| No database or accounts | Less data to protect |

## 🚀 Run it
```bash
npm install
npm test          # 9 tests for the evidence lock, exclusions, questions and brief
npx vercel dev    # needs GEMINI_API_KEY in .env.local
```

## Built with
React · TypeScript · Vite · Zod · Vitest · Vercel · Google Gemini API · Atkinson Hyperlegible

## Responsible design
- The screen warns users that text goes to an AI service.
- Pasted text is treated as data, not instructions.
- The user reviews and edits every point. Nothing is sent to a client automatically.
- Status is written in words, not shown by colour alone.

## Known limits
- A matching quote does not prove the interpretation is right.
- Input is limited to 4000 characters.
- No rate limiter of our own yet.

## Roadmap: three improvements for Round 3
1. **Client answer loop:** add replies and update the brief.
2. **Conflict detection:** show both statements that disagree.
3. **Saved brief versions:** see what changed.

## Testing and fixes
Tested by the team on the live app, plus written feedback from one reviewer.

| What we saw | What we changed |
|---|---|
| “No login needed” stopped the app asking about features | Exclusions no longer count as an answer |
| An excluded item appeared in the deliverables checklist | It now appears under “Not included” |
| One analysis failed on the live app | Added a retry and skip badly formed points |

### Reviewer feedback
> “Really useful concept! The UI is clean and easy to understand. I especially liked how it separates requirements into Confirmed, Unclear, and Missing. It would be even better with suggested questions and PDF export. Overall, a practical tool with good potential. Nice work!”

| Suggestion | Status |
|---|---|
| Suggested questions | Already in the app, below the brief. Making them easier to find is a next step |
| PDF export | Not built yet. Text copy and download work today |

## Team contributions
| Member | Contribution |
|---|---|
| Ritu Yadav | Repository setup, Vercel deployment, API configuration, testing on the live app |
| Arya Jha | Built a separate prototype of the same plan, used for comparison |

## AI disclosure
We used Claude (Anthropic) to write the code, bug fixes and this README. The team set up, deployed and tested the project. Google Gemini analyses requests inside the app.
