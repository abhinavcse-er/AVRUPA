# PragyaPath

**A personal BSEB Class 12 Arts learning portal.**

Created by **Abhinav Kumar Mishra** · [GitHub](https://github.com/abhinavcse-er)

Live portal: https://abhinavcse-er.github.io/AVRUPA/

## Included subjects

| Subject | BSEB subject code | Syllabus items |
|---|---:|---:|
| Hindi | 306 / 331 (Arts) | 38 |
| English | 305 / 330 (Arts) | 45 |
| History | 321 | 16 including map-work item |
| Political Science | 322 | 18 |
| Geography | 323 | 22 |
| Home Science | 319 | 18 |

## Current features

- Subject-wise chapter/topic navigation and search.
- Chapter-specific YouTube discovery links.
- Subject codes, book details, marks and practical notes.
- Official BSEB 2026 model-paper PDF links.
- 2025 Arts annual question papers for the six selected subjects, with matching answer resources where linked.
- A 30-question original practice bank (five MCQs per selected subject) with explanations.
- Quick-practice mode with instant feedback.
- Shuffled timed mini-mocks: 20 mixed-subject questions or a subject-specific mini-quiz.
- Result summary, accuracy percentage, answer review and explanations.
- Browser-local notes and completed-topic tracking.
- Responsive dark navy/indigo UI; Inter + Noto Sans Devanagari.
- Creator attribution on the login screen, dashboard and project documentation.

## Exam pattern reference

The 2026 official BSEB model papers show:
- History (321) and Political Science (322): 100 objective questions (attempt 50), 30 short-answer questions (attempt 15), and 8 long-answer questions (attempt 4); full marks 100, duration 3h 15m.
- Geography (323) and Home Science (319): 70 objective questions (attempt 35), 20 short-answer questions (attempt 10), and 6 long-answer questions (attempt 3); theory full marks 70, duration 3h 15m.
- Hindi and English language papers are marked for Arts subject codes 306/331 and 305/330 respectively in the subject references; confirm the exact paper code and pattern against the student's registration details and latest BSEB issue.

The portal's 20-question / 20-minute test is a **custom mini-mock**, not a full official BSEB paper. Subject mini-quizzes currently contain five questions each.

## Paper source notes

- Official BSEB 2026 model papers: https://biharboardonline.com/modelpaperinter.html
- 2025 Arts annual papers and answer resources are hosted by an independent educational website. Set labels are shown in the portal; confirm the question-paper set before using its matching answer resource.
- BSEB's public syllabus menu may not yet expose one consolidated 2026–27 official subject PDF for all subjects. The topic map is based on current subject-wise references and should be checked against the latest school/board-issued syllabus copy.

## Current limitations

- The question bank is an initial 30-question set, not a complete chapter-wise question bank and not labelled as past-year questions.
- Video buttons open YouTube search results; they are not curated individual lectures.
- Notes and progress are saved only in the current browser.
- The access key is checked in frontend code and is not secure for public production use. Server-side access validation and cloud sync are required before public production use.

## Run locally

Requires Node.js 20 or newer:

```bash
npm install
npm run dev
```

---

Created and maintained by **Abhinav Kumar Mishra**.
