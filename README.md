<div align="center">

# 📝 BriefReady

### Vague request in. Clear brief out.

![React](https://img.shields.io/badge/React-20232A?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white) ![Gemini](https://img.shields.io/badge/Google%20Gemini-4285F4?logo=googlegemini&logoColor=white)

**Team ScopeSquad** · Ritu Yadav · Arya Jha · CodeOfDuty Hackathon

🔗 **Live app:** _add your Vercel link_

[Problem](#the-problem) · [See it work](#-see-it-work) · [Evidence lock](#-what-makes-it-different-the-evidence-lock) · [Run it](#run-it) · [Roadmap](#roadmap-three-improvements-for-round-3)

</div>

---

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

## Run it
```bash
npm install
npm test          # 6 tests for the evidence lock, questions and brief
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

## User testing
Not done yet. We will add testers’ real feedback and our changes here.

## Team contributions
| Member | Role and responsibility |
|---|---|
| Ritu Yadav | Design and frontend: user flow, review screen, accessibility, user feedback |
| Arya Jha | AI and backend: Gemini setup, quote verification review, testing, deployment |

The initial code was generated with AI assistance. These are the areas each member is responsible for.

## AI disclosure
Claude (Anthropic) generated the initial code and this README. Gemini analyses requests inside the app.
