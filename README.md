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
- The base curated bank started with 500 objective questions: Hindi 84, English 84, History 83, Political Science 83, Geography 83, and Home Science 83. History now has 258 source-linked PYQ adaptations (35 from 2024 Set B, 36 from 2025 Set A, 43 from 2023 Annual, 47 from 2022 Annual, 32 from 2021 Set E, 26 from 2020 Annual, 15 from 2019 Annual, 10 from 2018 Annual, 6 from 2017 Annual, 4 from 2016 Annual, and 4 from 2015 Annual), bringing the current local total to **758** (History **341**).
- The next question-bank target is **500 per subject (3,000 total)**. Current per-subject counts are shown honestly in the portal's Question Bank Build panel; the 500-per-subject target is not yet complete.
- Every current question includes four options, a correct answer, and an explanation; answer positions are varied to avoid an always-A pattern.
- Topic-wise and subject-wise filters with 25-question progressive loading.
- Multi-site chapter-wise PYQ/objective archive links, including Shiwam's Classes, BiharStudySync, BSEB Portal, ReadEsy and multi-year paper archives.
- Quick-practice mode with instant feedback and chapter/topic filters.
- Shuffled 20-question timed mini-mocks drawn from the currently selected subject/topic or the full bank.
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

- The original 500-question base set is curated practice, not 500 verbatim official PYQs. The 35 History additions are simplified Hindi adaptations linked to the scanned 2024 Set B paper; they are not verbatim reproductions. Answers and explanations are independently curated, not an official BSEB answer key.
- Video buttons open YouTube search results; they are not curated individual lectures.
- Notes and progress are saved only in the current browser.
- The access key is checked in frontend code and is not secure for public production use. Server-side access validation and cloud sync are required before public production use.


## Question-bank reference sites

The question-bank chapter coverage and exam-style patterns were checked against these independent educational references:

- [BiharStudySync – History 2026 objectives](https://biharstudysync.in/bihar-board/12th/history/previous-year/2026/objective-questions)
- [BiharStudySync – Political Science 2026 objectives](https://biharstudysync.in/bihar-board/12th/political-science/previous-year/2026/objective-questions)
- [BiharStudySync – Geography 2026 objectives](https://biharstudysync.in/bihar-board/12th/geography/previous-year/2026/objective-questions)
- [BiharStudySync – Home Science 2026 objectives](https://biharstudysync.in/bihar-board/12th/home-science/previous-year/2026/objective-questions)
- [BiharStudySync – Hindi chapter-wise objective index](https://biharstudysync.in/bihar-board/12th/hindi)
- [Shiwam's Classes – History chapter-wise PYQ index](https://shiwamsclass.com/bihar-board/class-12/history/)
- [Shiwam's Classes – Political Science chapter-wise index](https://shiwamsclass.com/bihar-board/class-12/political-science/)
- [Shiwam's Classes – English chapter-wise PYQ index](https://shiwamsclass.com/bihar-board/class-12/english/)
- [BSEB Portal – History objective index](https://www.bsebportal.in/bihar-board-class-12-history-objective-questions/)
- [BSEB Portal – Political Science objective index](https://www.bsebportal.in/bihar-board-class-12-political-science-objective-questions/)
- [BSEB Portal – Home Science objective index](https://www.bsebportal.in/bihar-board-class-12-home-science-objective-questions/)

These are third-party study resources, not BSEB's official website. They are linked as supplementary PYQ/objective archives and for chapter coverage. Their published archive counts are not the same as the questions stored locally in PragyaPath. The current 758 local questions comprise the original 500-question curated practice bank plus 258 source-linked History PYQ adaptations. Do not treat the 500-per-subject target as completed until the portal's displayed count reaches 500 for each subject.

## History PYQ batch 01

- Added **35 chapter-wise History PYQ adaptations** in `src/history-pyq.js`.
- Source paper: [BSEB Intermediate Annual Examination 2024 – History (321), Set B, scanned question paper](https://bsebresult.in/wp-content/uploads/2024/12/bihar-board-class-12-history-321-set-b-2024.pdf).
- Paper identification printed on the scan: `24/A/XII-5008-(32/40)`.
- Original question numbers represented: 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 14, 15, 16, 17, 18, 19, 22, 23, 24, 25, 26, 30, 31, 32, 34, 37, 38, 39, 40, 41, 42, 63, 64, 65, 66.
- Each practice card links back to the scanned paper and shows the year, set, and original question number. Prompts are simplified Hindi adaptations rather than verbatim reproductions.
- The scanned paper includes handwritten marks; those marks are **not** treated as an official answer key. Answers and explanations were checked independently, and ambiguous items were left out.
- Count immediately after Batch 01: **History 118 / 500**; **535 questions** across all six subjects. This historical checkpoint predates Batch 02.

## History PYQ batch 02

- Added **36 chapter-wise History PYQ adaptations** in `src/history-pyq-2025.js`.
- Source paper: [BSEB Intermediate Annual Examination 2025 – History (321), Set A, scanned question paper](https://bsebresult.in/wp-content/uploads/2025/02/bihar-board-class-12-history-321-set-a-2025.pdf).
- Paper code printed on the scan: `25A/12/115`.
- Original objective question numbers represented: 1, 2, 3, 4, 5, 6, 9, 10, 13, 14, 16, 17, 20, 22, 25, 26, 34, 37, 38, 39, 41, 43, 44, 45, 46, 47, 48, 49, 50, 52, 56, 57, 62, 63, 64, 66.
- The scan contains handwritten ticks and annotations, some of which conflict with established historical references. The portal does not use those marks as an answer key; notable corrections include Q37 (Guru Arjan Dev), Q38 (Kannada), and Q46 (Russia).
- Questions are adapted into concise Hindi and each card links to the scanned source with its original year, set, and question number.
- NCERT cross-check references used for chapter facts include [Harappan civilisation](https://philoid.com/ncert/chapter/lehs101), [Vijayanagara](https://philoid.com/index.php/ncert/chapter/lehs203), and [the Class XII history textbook collection](https://philoid.com/ncert).
- Current count after Batch 02: **History 154 / 500**; **571 questions** across all six subjects. The per-subject target remains incomplete.

## History PYQ batch 03

- Added **43 chapter-wise History PYQ adaptations** in `src/history-pyq-2023.js`.
- Source paper: [BSEB Intermediate Annual Examination 2023 – History (321), Section A](https://bsebresult.in/wp-content/uploads/2024/12/BIHAR-BOARD-CLASS-12-HISTORY-2023.pdf).
- Original objective question numbers represented: 3, 4, 5, 10, 14, 15, 16, 17, 18, 21, 22, 23, 24, 28, 30, 32, 33, 34, 35, 37, 40, 42, 43, 46, 47, 48, 49, 50, 61, 63, 72, 73, 75, 78, 80, 83, 85, 86, 87, 93, 95, 96, 97.
- Question prompts are adapted into Hindi and each practice card links to the scanned paper with its original question number. The 1872 census item is explicitly clarified as the first **non-synchronous** census, distinguishing it from the first regular synchronous decennial census in 1881.
- Answers were cross-checked against independent reference material, including [Census of India](https://www.censusindia.gov.in/census.website/en/node/325), [Indian Railways / PIB](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158187&id=158187&lang=2&reg=48), [Indian National Congress – Subhas Chandra Bose as President](https://inc.in/congress-sandesh/tribute/subhas-chandra-bose-as-congress-president), [NCERT – Ruling the Countryside](https://ncert.nic.in/textbook/pdf/hess203.pdf), [NCERT – Kinship, Caste and Class](https://philoid.com/ncert/chapter/lehs103), [Government of India – Gandhi chronology](https://www.gandhismriti.gov.in/more/chronology-mahatma-gandhi), [SGPC – Guru Nanak Sahib](https://new.sgpc.net/ten-guru-sahibs/guru-nanak-sahib/), and [UNESCO – Hampi](https://whc.unesco.org/en/list/241/).
- Exact-string duplicate check against the currently loaded source rows found no duplicate question prompts. Similar-topic questions are kept only where the tested fact is different.
- Current count after Batch 03: **History 197 / 500**; **614 questions** across all six subjects. The 500-per-subject goal remains in progress.

## History PYQ batch 04

- Added **47 chapter-wise History PYQ adaptations** in `src/history-pyq-2022.js`.
- Source paper: [BSEB Intermediate Examination 2022 (Annual) – History (321)](https://www.bsebstudy.com/papers/bihar-board-class-12-history-2022.pdf).
- Original objective question numbers represented: 2, 3, 4, 5, 6, 7, 11, 13, 17, 19, 21, 22, 25, 28, 29, 30, 38, 41, 42, 43, 44, 45, 47, 48, 49, 52, 54, 58, 60, 62, 63, 64, 65, 68, 70, 72, 74, 75, 78, 83, 88, 89, 93, 95, 96, 99, 100.
- Prompts are adapted into concise Hindi and each card links to the scanned annual paper with its original question number. Topic overlap is retained only where the fact being tested is different (for example, the year of an Act versus its common name).
- Selected details were cross-checked against reference material, including [Indian National Congress – first woman President](https://inc.in/brief-history-of-congress/1915-1925), [Humayun-Nama – Banglapedia](https://en.banglapedia.org/index.php/Humayun_Namah), and [Jahangir – Encyclopaedia Iranica](https://www.iranicaonline.org/articles/jahangir/).
- Exact-string duplicate check against the currently loaded source rows found no duplicate question prompts.
- Current count after Batch 04: **History 244 / 500**; **661 questions** across all six subjects. The 500-per-subject goal remains in progress.

## History PYQ batch 05

- Added **32 chapter-wise History PYQ adaptations** in `src/history-pyq-2021.js`.
- Source paper: [BSEB Intermediate Annual Examination 2021 – History (321), Set E](https://biharboardquestionpaper.com/wp-content/uploads/2025/09/BIHAR-BOARD-CLASS-12-HISTORY-321-E-2021-QUESTION-PAPER.pdf).
- Original objective question numbers represented: 3, 4, 7, 8, 12, 14, 18, 20, 22, 27, 31, 38, 40, 47, 49, 52, 53, 54, 56, 58, 64, 66, 67, 68, 72, 75, 80, 81, 86, 89, 94, 100.
- The scan contains handwritten answer marks; these are not treated as a verified answer key. Examples corrected in the adaptations: Q53 (Sanchi Stupa is Buddhist, not Jain); Q51 (first Buddhist council is already covered elsewhere and was not imported from this paper's incorrect Sarnath tick); Q94 uses the standard birthplace name Kundagrama near Vaishali.
- The Mahālwari item is clarified: the 1833 settlement in the North-Western Provinces was put into effect under Lord William Bentinck on the basis of Holt Mackenzie's proposals.
- Selected cross-checks: [official INC session archive – 1916 Lucknow president](https://inc.in/congress-sandesh/archives/synopsis-of-plenary-sessions-from-1885-to-2018), [Gandhi Heritage Portal – Gandhi-Irwin Pact](https://gandhiheritageportal.org/gandhi-irwin-pact), [IGNOU – Ayagar system](https://www.egyankosh.ac.in/bitstream/123456789/73304/1/Unit-7.pdf), [INFLIBNET – Delhi Sultanate coinage / Jital](https://epgp.inflibnet.ac.in/epgpdata/uploads/epgp_content/S000829IC/P001738/M023986/LM/1507699489P09-M24-CoinsofDelhiSultanate-LM.pdf).
- Exact-string duplicate check against the currently loaded question rows found no duplicate prompts in this batch.
- Current count after Batch 05: **History 276 / 500**; **693 questions** across all six subjects. The target remains in progress.

## History PYQ batch 06

- Added **26 chapter-wise History PYQ adaptations** in `src/history-pyq-2020.js`.
- Source paper: [BSEB Intermediate Annual Examination 2020 – History](https://biharboardquestionpaper.com/wp-content/uploads/2025/09/bihar-board-class-12-history-2020-question-paper.pdf).
- Original objective question numbers represented: 3, 5, 8, 9, 10, 11, 16, 17, 19, 20, 21, 23, 24, 26, 28, 29, 31, 33, 35, 36, 37, 44, 46, 47, 52, 59.
- The duplicate 2020 question about the start year of the Non-Cooperation Movement was deliberately omitted because that fact already exists in the base bank.
- Selected facts cross-checked against references: [IGNCA – Niccolò Conti’s early Vijayanagara visit](https://ignca.gov.in/Asi_data/41498.pdf), [IGNOU – Ryotwari system in Madras](https://egyankosh.ac.in/bitstream/123456789/73857/1/Unit-6.pdf), [National Health Mission – tobacco control history and Jahangir’s prohibition](https://www.nhm.gov.in/NTCP/Surveys-Reports-Publications/Report_on_Tobacco_Control_in_India.pdf), [UNESCO – India Gate / New Delhi urban context](https://whc.unesco.org/en/list/233/), and [Victoria Memorial Hall – Ain-i-Akbari author](https://museumsofindia.gov.in/repository/record/vmh_kol-R553-C205-2901).
- Exact-string duplicate check found one repeated Non-Cooperation question; it was removed before integration. No exact duplicates remain in this batch.
- Current count after Batch 06: **History 302 / 500**; **719 questions** across all six subjects. The 500-per-subject target is still in progress.

## History PYQ batch 07

- Added **15 chapter-wise History PYQ adaptations** in `src/history-pyq-2019.js`.
- Source paper: [BSEB Intermediate Annual Examination 2019 – History (321), Section A](https://biharboardquestionpaper.com/wp-content/uploads/2025/09/bihar-board-class-12-history-2019-question-paper.pdf).
- Original objective question numbers represented: 8, 13, 17, 18, 20, 22, 27, 30, 33, 34, 36, 38, 47, 48, 50.
- Repeated facts already present in the local question bank were deliberately skipped (for example, Fatehpur Sikri as capital, Delhi Chalo, Harappan Bronze Age, Dandi March year, Goa 1510, Indica author, Non-Cooperation start year and Mahavira/Jain basics).
- Question wording is adapted into concise Hindi. Each practice card links to the scanned 2019 annual paper and displays the original question number.
- Cross-check references include [Cambridge University Press – Choudhary Rahmat Ali and the 1933 Pakistan pamphlet](https://www.cambridge.org/core/books/abs/muslims-against-the-muslim-league/choudhary-rahmat-ali-and-his-political-imagination-pak-plan-and-the-continent-of-dinia/20E77B5DA8462AE0DB44711CBC72599D), [IGNOU – Ashoka's Dhamma policy](https://egyankosh.ac.in/bitstream/123456789/20146/1/Unit-21.pdf), [PIB – Champaran Satyagraha in Bihar](https://www.pib.gov.in/newsite/printrelease.aspx?lang=2&reg=3&relid=160650), [Fa-Hien during Chandragupta II](https://www.pmfias.com/fa-hien-travelled-during-chandragupta-ii-reign-pyq-2025/), [Mumbai City district – Gateway of India architecture](https://mumbaicity.gov.in/en/tourist-place/gateway-of-india/), [Pakistan Prime Minister's Office – Liaquat Ali Khan](https://pmo.gov.pk/former_pms.php), [NCERT – women devotees in Bhakti traditions](https://philoid.com/ncert/chapter/lehs202), [Jainpedia – Mahavira and the five vows](https://jainpedia.org/article/themes/principles/jain-beliefs/vows/), and [Bihar Government – Pir Ali in the 1857 Patna revolt](https://betastate.bihar.gov.in/iprdwebsite/aboutus).
- Exact-string duplicate check against every currently loaded local question file found **zero duplicates** in this batch.
- Current count after Batch 07: **History 317 / 500**; **734 questions** across all six subjects. The 500-per-subject target remains incomplete.

## History PYQ batch 08

- Added **10 chapter-wise History PYQ adaptations** in `src/history-pyq-2018.js`.
- Source paper: [BSEB Intermediate Annual Examination 2018 – History (321), Section A](https://bsebresult.in/wp-content/uploads/2024/12/bihar-board-class-12-history-2018.pdf).
- Original objective question numbers represented: 4, 6, 8, 9, 10, 14, 21, 22, 28, 35.
- Repeated questions from the 2018 scan were omitted where the same fact already exists in newer local batches—for example, the R.D. Banerji/Mohenjo-daro fact was retained as new, but Virupaksha temple–Hampi, the fourth Buddhist council/Kanishka, the Ayangar system, Nizamuddin Auliya's Chishti affiliation, Doctrine of Lapse/Dalhousie, Lord Canning in 1857, the 1919 reforms, and other repeated items were skipped where already covered.
- The ten prompts are adapted into concise Hindi and each practice card links to the scanned 2018 annual paper with its original question number.
- Cross-check references include [ASI Annual Report – R. D. Banerji and Mohenjo-daro](https://indike.org/pramana/inp.archaeology.asi.ar.1925-26.c4.s2), [SCERT – Samudragupta as the 'Napoleon of India'](https://d21mc000xink7q.cloudfront.net/scert/textbook/syllabuspdf/11th_History_EM_Text.pdf), [NCERT – eight forms of marriage](https://philoid.com/ncert/chapter/lehs103), [IGNCA – Mahabharata war narrative](https://ignca.gov.in/Online-Books-journals/Purana2004Vol-2.pdf), [IGNOU – Kabir and Ramananda](https://egyankosh.ac.in/bitstream/123456789/48764/1/Block-2.pdf), and [Oxford Academic – Megasthenes as envoy to Chandragupta Maurya](https://academic.oup.com/edited-volume/61673/chapter-abstract/549654999).
- Exact-string duplicate check against all currently loaded local question files found **zero duplicates** in this batch.
- Current count after Batch 08: **History 327 / 500**; **744 questions** across all six subjects. The per-subject target remains in progress.

## History PYQ batch 09

- Added **6 chapter-wise History PYQ adaptations** in `src/history-pyq-2017.js`.
- Source paper: [BSEB Intermediate Annual Examination 2017 – History (321)](https://www.bsebstudy.com/papers/bihar-board-class-12-history-2017.pdf).
- Original objective question numbers represented: 15, 16, 17, 34, 38, 39.
- The bank includes new facts on the Vijayanagara royal title *Raya*, the five books of `Ain-i-Akbari`, Sher Shah's land-revenue system, the first passenger railway, the Cabinet Mission chair, and the date of Royal Assent for the Indian Independence Act.
- Repeated facts already loaded locally were excluded, including Mohenjo-daro's Great Bath, the Mahabharata's 18-day war, Mahavira's additional vow, Al-Biruni's association with Mahmud of Ghazni, the Hampi/Vijayanagara connection, the 1336 foundation, the Non-Cooperation/Din-i-Ilahi facts, and the 1853/1947 facts where already covered.
- Selected cross-checks: [NCERT – five books of Ain-i-Akbari](https://www.ncert.nic.in/textbook/pdf/lehs204.pdf), [IGNOU – Sher Shah's revenue system](https://egyankosh.ac.in/bitstream/123456789/66570/1/Block-6.pdf), [NCERT – Vijayanagara rulers called rayas](https://philoid.com/index.php/ncert/chapter/lehs203), [Indian Railways / PIB – first passenger train in 1853](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158187&id=158187&lang=2&reg=48), [Ministry of External Affairs – Cabinet Mission](https://www.mea.gov.in/Images/attach/amb/Volume_17_02.pdf), and [UK legislation – Indian Independence Act, 18 July 1947](https://www.legislation.gov.uk/ukpga/Geo6/10-11/30).
- Exact-string duplicate check against all currently loaded local question files found **zero duplicates** in this batch.
- Current count after Batch 09: **History 333 / 500**; **750 questions** across all six subjects. The per-subject target remains in progress.

## History PYQ batch 10

- Added **4 distinct chapter-wise History PYQ adaptations** in `src/history-pyq-2016.js`.
- Source paper: [BSEB Intermediate Annual Examination 2016 – History (321)](https://www.bsebstudy.com/papers/bihar-board-class-12-history-2016.pdf).
- Original question numbers represented: 14, 21, 27, 34.
- Added facts: Qutb Minar was started by Qutb-ud-Din Aibak and extended by Iltutmish; Bairam Khan was Akbar's regent; Elizabeth I granted the East India Company its charter in 1600; C. Rajagopalachari was the last Governor-General of independent India.
- Repeated facts from the paper were deliberately omitted, including Great Bath, Ashoka's Dhamma, Samudragupta, Arthashastra, Fourth Buddhist Council, Vijayanagara's foundation, Mahavira's fifth vow, Poona Pact and already-loaded 1857 facts.
- Cross-check references: [Archaeological Survey of India – Qutb Minar](https://asi.nic.in/pages/WorldHeritageQutbMinar), [history of Akbar and Bairam Khan's regency](https://www.egyankosh.ac.in/bitstream/123456789/22068/1/Unit-21.pdf), [IGNCA – Elizabeth I's Company charter, 31 December 1600](https://ignca.gov.in/Asi_data/13961.pdf), and [Press Information Bureau – C. Rajagopalachari](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2082870&lang=2&noshow=1&reg=48).
- Exact-string duplicate check against all currently loaded local question files found **zero duplicates** in this batch.
- Current count after Batch 10: **History 337 / 500**; **754 questions** across all six subjects. The 500-per-subject target is still in progress.

## History PYQ batch 11

- Added **4 chapter-wise History PYQ adaptations** in `src/history-pyq-2015.js`.
- Source paper: [BSEB Intermediate Annual Examination 2015 – History (321)](https://www.bsebstudy.com/papers/bihar-board-class-12-history-2015.pdf).
- Original question numbers represented: 8, 9, 30, 32.
- Added facts: meaning of janapada; punch-marked coin metals; the year of the Cornwallis Code; the announcement to move the capital from Calcutta to Delhi.
- The unclear OCR wording in Q7 and repeated Santhal-revolt leader/year, Poona Pact, Al-Biruni, Goa, and existing Mughal/Harappan facts were deliberately not imported.
- Cross-check references: [NCERT Class XII – Janapada](https://assets.upscyatra.in/ncert-books/history/NCERT-Class-12-History-Part-1%20%281%29.pdf), [Reserve Bank of India – ancient coinage](https://www.rbi.org.in/commonman/English/Currency/Scripts/Ancient.aspx/Home.aspx), [India Code – Bengal Regulations of 1793](https://www.indiacode.nic.in/bitstream/123456789/19146/1/a1874-15.pdf), and [Delhi Archives – 1911 capital announcement](https://delhiarchives.delhi.gov.in/archives/history).
- Exact-string duplicate check against all currently loaded local question files found **zero duplicates** in this batch.
- Current count after Batch 11: **History 341 / 500**; **758 questions** across all six subjects. The target is still in progress.

## Run locally

Requires Node.js 20 or newer:

```bash
npm install
npm run dev
```

---

Created and maintained by **Abhinav Kumar Mishra**.
