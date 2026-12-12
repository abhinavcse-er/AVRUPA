# PragyaPath

**A personal BSEB Class 12 Arts learning portal.**

Created by **Abhinav Kumar Mishra** · [GitHub](https://github.com/abhinavcse-er)

Live portal: https://abhinavcse-er.github.io/AVRUPA/

## Included subjects

| Subject | BSEB subject code | Syllabus items in the portal |
|---|---:|---:|
| Hindi | 306 / 331 (Arts) | 38 |
| English | 305 / 330 (Arts) | 45 |
| History | 321 | 16 including map-work item |
| Political Science | 322 | 18 |
| Geography | 323 | 22 |
| Home Science | 319 | 18 |

## Current portal features

- Complete subject-wise chapter/topic navigation for the six selected Arts subjects.
- Searchable chapter/topic lists.
- Chapter-specific YouTube search links.
- Official BSEB 2026 model-paper link for each selected subject.
- Subject code, book details and marks/practical information shown in the syllabus view.
- Local notes and topic completion tracking.
- Responsive dark navy/indigo interface with Inter and Noto Sans Devanagari font pairing.
- Creator credit on the entry screen, dashboard footer and this README.

## Syllabus source and verification note

The chapter map is compiled from current 2026–27 subject-wise references for Hindi, English, History, Geography, Political Science and Home Science. Official BSEB 2026 model papers are linked for all six subjects to cross-check board subject labels and paper formats.

The public BSEB syllabus index currently still exposes a combined Class XI–XII syllabus link labelled 2023–24 and 2024–25. Therefore, the portal deliberately labels the chapter map as a current reference and advises students to compare any revised/deleted topic with the latest school/board-issued subject PDF and their registered subject codes. One Home Science chapter title is normalized where the public source wording appears garbled; match that title with the textbook contents.

## Current limitations

- The practice area still contains only starter MCQs; full chapter-wise question banks and timed mock tests are not yet implemented.
- Video buttons open YouTube search results; they are not yet curated/verified individual lectures.
- Notes and completion progress are stored in the current browser only.
- The access key is currently checked in frontend code and is not secure for public production use. Move access validation to a server-side function before treating this as a secure private portal.
- The current public BSEB index and subject-wise summaries do not provide one consistent, directly accessible official 2026–27 PDF set for all six subjects; use the source links in the portal and your school-issued copy as the final authority.

## Official BSEB reference pages

- BSEB website: https://biharboardonline.com/
- BSEB Intermediate Model Papers: https://biharboardonline.com/modelpaperinter.html
- BSEB syllabus page currently listed by the board: https://biharboardonline.com/files/Class_XI%20-XII_Syllabus_2023-25_and_2024-26.pdf

## Run locally

Requires Node.js 20 or newer:

```bash
npm install
npm run dev
```

---

Created and maintained by **Abhinav Kumar Mishra**.
