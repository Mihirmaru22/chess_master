---
title: "Data verification and update policy"
last_verified: 2026-12-23
recruitment_cycles_covered: "Applies to every cycle in the repository"
stability_class: "A for the method; B for the completeness scores"
next_review_trigger: "Any change to schema.json; any document upgraded to VERIFIED-OFFICIAL; the start of a new recruitment cycle"
---

# Data verification and update policy

**Change one record at a time, keep the old value, and raise a label only after opening the official document.** The rest of this file says when to check a record, how to change it, and how complete the evidence is for each exam.

The intervals, weights and scores here are this repository's own rules (INFERRED). No recruiting body sets them.

## 1. Stability classes

| Class | Meaning | Examples | Default check |
|---|---|---|---|
| A | Stable: a closed fact | Past vacancies, past cutoffs, dates held | Only if a source is challenged |
| B | Depends on the cycle | Pattern, vacancies, age date, fee, form dates | At every new notice, corrigendum or result |
| C | Depends on a policy decided elsewhere | Dearness allowance, creamy-layer limit, promotion rules, indicative calendars | By interval, even when no notice appears |

The class is in the front matter of each document. A document can hold more than one class; the strictest applies to the fact being used.

## 2. What every time-sensitive record needs

| Field | Where it is stored | Rule |
|---|---|---|
| Last verified | `last_verified` | The day the source was checked. Do not change it because the file was edited |
| Effective date | `start_date`, `ref_dates` or the notice date in `notes` | The date from which the fact applies |
| Cycle | `cycle`, `cycle_year` | The organisation's own label, such as XVI or 2026-27/09 |
| Source | `source_url`, plus a row in [sources.csv](data/sources.csv) | The document itself, not a page that mentions it |
| Previous value | `notes`, as "was X until DATE, SOURCE", or an older `version` row | Never deleted |
| Current value | The value column | One value per row |
| Status | `status` for dates; `verification_label` for all rows | See sections 5 and 6 |

If a file has no column for a field, use `notes`. Example of a changed date, with invented placeholders:

`start_date` = NEW DATE; `verification_label` = VERIFIED-OFFICIAL; `source_url` = corrigendum link; `last_verified` = today; `notes` = "Was OLD DATE until CORRIGENDUM DATE, notification link".

## 3. When to check each type of record

| Record | Class | Trigger | Longest interval | Where to look |
|---|---|---|---|---|
| Open application windows | B | 7 days before closing, the closing day, the day after | Daily while open | The notice page, for extensions |
| New advertisements | B | None needed | Weekly | Careers pages of SBI, IBPS, RBI, SEBI, NABARD, SIDBI |
| Exam dates of a live cycle | B | Call letter, exam notice, corrigendum; 14 days before the exam | Every two weeks | The cycle's page |
| Annual calendars | C | Mid-January for IBPS; October for RBI | Yearly, plus any revision | The organisation's calendar |
| Eligibility and age dates | B | Every new notice, even if the rule looks unchanged | Each cycle | The detailed notice |
| Exam structure, timing, negative marking | B | New notice, information handout, call letter | Each cycle | Same |
| Syllabus and topic evidence | B | New annexure; reports after each exam | Each cycle | Annexure first, then exam reports |
| Vacancies | B | Corrigendum or updated annexure | Every two weeks while the cycle is live | The cycle's page; IBPS changes totals within a cycle |
| Cutoffs | A once final | Each result | After each stage | Official result or scorecard |
| Applicants | A | Result documents, annual reports, RTI replies | Yearly | Official files |
| Basic pay scales | C | A new settlement or pay revision | Yearly | The settlement or the notice |
| Dearness allowance | C | Each new DA order | Quarterly for banks; as published for others | The DA circular |
| In-hand estimates | C | Any change in DA, HRA, tax or pension rules | With each DA change | Recalculate; never copy a coaching figure |
| OBC list, certificate and income limit | C | Central or State order, court ruling, new notice | Every six months, and before each application | NCBC, DoPT, the notice |
| Promotion, transfer, bond | C | New policy or notice | Yearly | Policy document or notice |
| Links | B | A broken link | Every six months | The new address of the same document |
| Projections | C | Any official date | At each new notice | Replace, do not adjust |

The full state changes for dates are in [RECRUITMENT_CALENDAR.md](RECRUITMENT_CALENDAR.md#how-to-handle-future-cycles).

## 4. How to find outdated records

A record is suspect if any of these is true:

1. Its date is in the past and `status` is still `confirmed` or `tentative`.
2. `last_verified` is older than the interval in section 3.
3. A newer `cycle` exists for the same `exam_id` in another file.
4. `notes` says tentative, pending, extract or not opened, and the event has since taken place.
5. The document's front matter names a trigger that has passed.

This lists dates that have passed, and open rows not checked for 14 days. Run it in `data/`:

```python
import csv, datetime as d
today = d.date.today()
for r in csv.DictReader(open("calendar_events.csv", encoding="utf-8")):
    if r["status"] == "historical":
        continue
    end = r["end_date"] or r["start_date"]
    if end and end < today.isoformat():
        print("PASSED", r["exam_id"], r["cycle"], r["event_type"], end)
    elif (today - d.date.fromisoformat(r["last_verified"])).days > 14:
        print("CHECK ", r["exam_id"], r["cycle"], r["event_type"], end)
```

A passed date does not prove that the event took place. Look for the result or notice before using `reported_as_held`.

## 5. How to update one record

1. **Open the source.** If it cannot be opened, stop at REPORTED-T3.
2. **Find the row** by its key in [schema.json](data/schema.json).
3. **Decide whether to edit or add.** A new cycle, a new vacancy version or a second cutoff list is a new row. A corrected date or typing error is an edit, with the old value in `notes`.
4. **Fill** `source_url`, `verification_label`, `last_verified` and `notes`.
5. **Register the source** in [sources.csv](data/sources.csv) if the URL is new, and in [SOURCE_REGISTER.md](SOURCE_REGISTER.md).
6. **Find the documents that repeat the value.** Search the folder for the old value and for the exam name. Change only those lines.
7. **Update the front matter** of a document (`last_verified`, `next_review_trigger`) only if the whole document was rechecked. Otherwise put the date beside the line.
8. **Close the matching line** in [RESEARCH_GAPS.md](RESEARCH_GAPS.md).
9. **Run the checks** in section 8. Update row counts in `schema.json` and [data/README.md](data/README.md).

If a document and a dataset disagree, the one with the opened official source is right. If neither has one, record a conflict.

## 6. Labels

| Label | Use it when | It can become VERIFIED-OFFICIAL if |
|---|---|---|
| VERIFIED-OFFICIAL | The official document was opened and the value read in it | Already there |
| REPORTED-T3 | A secondary site says so, or official text was seen only as a search extract | Someone opens the official document and reads the same value |
| RECONSTRUCTED | Built from memory-based papers | Only if the organisation publishes the paper |
| ANECDOTAL-T4 | Personal, union or forum account | Never; find a document instead |
| INFERRED | Worked out from other facts | Never; replace it with a published value |
| PROJECTION | A future value estimated from the past | Never; replace it with the official date |
| CONFLICT | Sources disagree and nothing official settles it | An official document settles it |
| NOT-FOUND | Looked for and not found | The value is found and read |

- **Several secondary sites agreeing does not raise a label.** They often copy each other.
- **An official address does not raise a label.** The document must have been opened.
- **Labels go down at once.** If a link dies and no copy was read, keep the label and note the date it was read. If the reading itself is in doubt, lower it.
- **A combined value takes the lowest label of its parts.**

## 7. Conflicts

1. Check that both sources mean the same thing: cycle, stage, category, maximum marks, gross or in-hand.
2. An opened official document beats any secondary source. A later official document beats an earlier one.
3. If two official documents disagree, the detailed advertisement or corrigendum for that cycle governs. Record the reading as INFERRED.
4. If nothing official settles it, keep one row per value, label each CONFLICT and separate them with `variant`, `version` or `part`.
5. Never average, and never pick the more convenient value. A document may state a preferred value if it gives the reason.
6. Mark a value that breaks its own table, such as an OBC cutoff below the SC one, as "do not use".
7. Add the conflict to [RESEARCH_GAPS.md](RESEARCH_GAPS.md).

## 8. Quality control

**Checks a script can make, before every save**

- Headers match `schema.json`; keys are unique; `exam_id` values exist in `exams.csv` where the column is present.
- Dates are valid and end dates are not before start dates.
- Labels are in the allowed list. Rows with a value and a VERIFIED-OFFICIAL label have a source.
- Every URL in a dataset is in `sources.csv`.
- Internal links and headings in the documents resolve.
- Row counts match `schema.json` and `data/README.md`.

**Checks a person makes**

- Read the source beside the row for every changed value.
- Recheck a sample of 10 rows for each changed file, with at least half from VERIFIED-OFFICIAL rows.
- Test each cutoff table for order: a reserved category above UR, or OBC below SC, needs a note.
- Recalculate one salary line by hand when the DA changes.
- Have a second person check any date or eligibility clause that someone will act on.

**Privacy.** No name, contact detail, roll number, certificate number or payslip identity goes into any file here.

## 9. Independent fact check

**On 2026-12-24 an independent check compared 187 facts with the official PDFs and found no wrong value.** It was run by another AI worker, not by a person. A human check is still worth making before anyone acts on a date or an eligibility clause.

| Part | Result |
|---|---|
| Covered | SBI PO 2026-27; IBPS PO, CSA and SO IT; RRB XV; SEBI 2025; SIDBI 2026-27; bank pay scales |
| Random sample | 25 of the 853 VERIFIED-OFFICIAL rows in `vacancies.csv`, `cutoffs.csv` and `exam_stages.csv` (seed 20261224): all matched |
| Quotations | Every quotation from a downloaded document was found word for word |
| Pay | In-hand figures recalculated from the stated inputs; the largest gap was ₹1 |
| Filled afterwards | Nine blank SEBI cells in `exam_stages.csv`, from the [Phase I handout](https://www.sebi.gov.in/sebi_data/careerfiles/jan-2026/1767434070033.pdf) and [Phase II handout](https://www.sebi.gov.in/sebi_data/careerfiles/feb-2026/1770879184074.pdf) |
| Reworded afterwards | The IBPS PO edit-window rule, in [IBPS_RESEARCH.md](IBPS_RESEARCH.md) and [OBC_RESERVATION_GUIDE.md](OBC_RESERVATION_GUIDE.md) |
| Odd but correct | RRB XII, Gujarat Scale I: 50 posts with OBC 1 and EWS 17, as the official PDF prints |
| Not checked | SEBI vacancies for 2015 to 2017 and the 2023 Legal cycle; every REPORTED-T3 input (the 31.33% DA rate, tax rules, RBI, NABARD, coaching cutoffs); the ecosystem report, source register, gaps report, this policy, the index and `sources.csv` |

A clean result on opened documents says nothing about the facts that rest on secondary sources. A sample of 25 rows also cannot rule out errors in the other 828.

## 10. Completeness checklist for one exam

| Area | Complete when the file holds |
|---|---|
| Basic | Conducting body, post, grade, cycle, latest status, official page |
| Eligibility | Age and its date, degree clause and its date, experience, percentage, language, attempts, nationality |
| Structure | Every stage, paper, questions, marks, time, negative marking, qualifying or merit, final formula |
| Syllabus | The official list or a statement that none exists; topics with evidence by year |
| Salary | Basic, gross with date and DA, what is left out, in-hand with city and deductions |
| Cutoffs | Overall and sectional, by category and stage, for the last five cycles, with maximum marks |
| Dates | Notice, window, each stage, result; next cycle or a statement that none is announced |
| All areas | Label, link, date checked and conflicts for every value |

## 11. Research completeness by exam

**The score measures how much of the evidence was found and how good it is. It does not measure confidence in a forecast, the quality of the exam, or anyone's fit for it.** A high score means that most facts were read in official documents.

**Formula:** score = 100 × Σ(weight × mark) ÷ Σ(weight of the areas that apply).

| Area | Weight | Why |
|---|---|---|
| Basic | 10 | Identifies the post |
| Eligibility | 20 | Decides whether anyone can apply |
| Structure | 15 | Decides how to prepare |
| Syllabus | 15 | Same |
| Salary | 10 | Affects the choice, but not the application |
| Cutoffs | 15 | Shows the standard needed |
| Dates | 15 | A missed date ends the attempt |

| Mark | Meaning |
|---|---|
| 1 | Official document opened, and the area is complete for the latest cycle |
| 0.75 | Official document opened, but one part is missing or secondary |
| 0.5 | Search extract or secondary source; or an opened official document for one part only, with the rest secondary or missing |
| 0.25 | Partial, one round only, outdated, reconstructed or in conflict; or official test names only |
| 0 | Missing, or not in existence yet |
| n/a | The area does not apply; its weight is left out |

Example, SBI PO: 10×1 + 20×1 + 15×1 + 15×0.5 + 10×0.75 + 15×0.5 + 15×0.75 = 78.75, shown as 79.

The marks were set by a script from the "Evidence coverage" tables in the seven organisation reports. 4 cells were adjusted because the report's text says more than its table:

- **SBI Junior Associate, syllabus:** the 2026 Main handout, added from another note, names topics.
- **SBI Assistant Manager (System), salary:** cell says official, but the report records no figure.
- **NABARD Grade A, salary:** the 2026 gross is in CONFLICT.
- **RBI Grade B General, structure:** the ESI and FM paper time is in CONFLICT.

| Exam | Basic | Eligibility | Structure | Syllabus | Salary | Cutoffs | Dates | Score |
|---|---|---|---|---|---|---|---|---|
| SEBI Grade A IT | 1 | 1 | 1 | 1 | 0.75 | 1 | 1 | **98** |
| SIDBI contract | 1 | 1 | 1 | n/a | 0.75 | n/a | 1 | **96** |
| SEBI Grade A other streams | 1 | 1 | 1 | 0.75 | 0.75 | 0.75 | 1 | **90** |
| SIDBI Grade A | 1 | 1 | 1 | 1 | 0.75 | 0.5 | 1 | **90** |
| SIDBI Grade B | 1 | 1 | 1 | 1 | 0.75 | 0 | 1 | **83** |
| SBI Customer Relationship Executive | 1 | 1 | 1 | n/a | 1 | 0 | 1 | **82** |
| SBI PO | 1 | 1 | 1 | 0.5 | 0.75 | 0.5 | 0.75 | **79** |
| SBI other IT posts | 1 | 1 | 1 | n/a | 0.75 | 0 | 1 | **79** |
| IBPS PO/MT | 1 | 1 | 1 | 0.5 | 0.5 | 0.5 | 0.75 | **76** |
| SBI Junior Associate | 1 | 1 | 1 | 0.5 | 0.75 | 0.25 | 0.75 | **75** |
| SBI Assistant Manager (System) | 1 | 1 | 1 | 1 | 0 | 0 | 1 | **75** |
| SBI Apprentices | 1 | 1 | 1 | 0.25 | 1 | 0 | 1 | **74** |
| RRB Officer Scale I | 1 | 1 | 1 | 0.5 | 0.25 | 0.5 | 0.75 | **74** |
| IBPS CSA | 1 | 1 | 1 | 0.5 | 0.5 | 0.25 | 0.75 | **73** |
| IBPS SO IT Officer | 1 | 1 | 1 | 0.25 | 0.5 | 0.5 | 0.75 | **73** |
| SBI Circle Based Officer | 1 | 1 | 1 | 0.25 | 0.5 | 0.25 | 0.75 | **69** |
| IBPS SO other five streams | 1 | 1 | 1 | 0 | 0.5 | 0.25 | 0.75 | **65** |
| RRB Office Assistant | 1 | 1 | 1 | 0.25 | 0 | 0.5 | 0.5 | **64** |
| RRB Scale II GBO | 1 | 1 | 1 | 0.25 | 0 | 0.25 | 0.5 | **60** |
| RRB Scale II IT | 1 | 1 | 1 | 0.25 | 0 | 0.25 | 0.5 | **60** |
| RRB Scale II other specialists | 1 | 1 | 1 | 0.25 | 0 | 0.25 | 0.5 | **60** |
| RRB Scale III | 1 | 1 | 1 | 0.25 | 0 | 0.25 | 0.5 | **60** |
| NIACL AO | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.25 | 0.5 | **46** |
| IFSCA | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.25 | 0.5 | **46** |
| NABARD Grade A | 0.5 | 0.5 | 0.5 | 0.25 | 0.25 | 0.5 | 0.5 | **44** |
| RBI Grade B General | 0.5 | 0.5 | 0.25 | 0.25 | 0.5 | 0.5 | 0.5 | **43** |
| RBI Grade A General | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0 | 0.5 | **43** |
| NABARD Development Assistant | 0.5 | 0.5 | 0.5 | 0 | 0.5 | 0.25 | 0.5 | **39** |
| PFRDA | 0.5 | 0.5 | 0.25 | 0.25 | 0.5 | 0.25 | 0.5 | **39** |
| RBI Assistant | 0.5 | 0.5 | 0.5 | 0 | 0.25 | 0.25 | 0.5 | **36** |
| RBI Grade B DEPR/DSIM | 0.5 | 0.5 | 0.5 | 0 | 0.5 | 0.25 | 0.25 | **35** |
| RBI Junior Engineer | 0.5 | 0.5 | 0.5 | 0 | 0.5 | 0 | 0.5 | **35** |
| UIIC AO | 0.5 | 0.5 | 0.5 | 0 | 0.5 | 0 | 0.5 | **35** |
| NICL AO | 0.5 | 0.25 | 0.5 | 0 | 0.5 | 0.25 | 0.5 | **34** |
| ECGC PO | 0.5 | 0.5 | 0.25 | 0 | 0.5 | 0 | 0.5 | **31** |
| IRDAI | 0.5 | 0.5 | 0.25 | 0 | 0.5 | 0 | 0.5 | **31** |
| IPPB | 0.25 | 0.5 | 0.5 | 0 | 0 | 0 | 0.75 | **31** |
| NABARD contract | 0.5 | 0.25 | 0 | n/a | 0.25 | n/a | 0.5 | **29** |
| EXIM trainee | 0.5 | 0.5 | 0.25 | 0 | 0.25 | 0 | 0.5 | **29** |
| RBI Lateral experts | 0.5 | 0.5 | 0 | 0 | 0.5 | 0 | 0.5 | **28** |
| RBI Young Professionals | 0.5 | 0.5 | 0 | 0 | 0.5 | 0 | 0.5 | **28** |
| GIC Re | 0.5 | 0.5 | 0 | 0 | 0.5 | 0 | 0.5 | **28** |
| LIC AAO | 0.5 | 0.5 | 0.5 | 0 | 0.5 | 0 | 0 | **28** |
| IBPS own posts | 0.25 | 0.5 | 0 | 0 | 0.5 | 0 | 0.5 | **25** |
| Banks' direct IT drives | 0.5 | 0.5 | 0 | 0 | 0 | 0 | 0.5 | **23** |
| NABARD Grade B | 0.5 | 0.25 | 0 | 0 | 0 | 0.25 | 0.25 | **18** |
| OICL AO | 0.5 | 0.25 | 0 | 0 | 0 | 0 | 0.5 | **18** |
| NHB, NaBFID, IIFCL, IBBI, NPS Trust, AIC, IDBI (as a group) | 0.25 | 0.25 | 0 | 0 | 0.25 | 0 | 0.25 | **14** |
| RBI Non-CSG officers | 0.5 | 0 | 0 | 0 | 0 | 0 | 0.5 | **13** |

**After the fact check** the scores were run again and did not change. The nine SEBI cells it filled sit under Structure, which was already at 1.

**How to read the results**

- **SEBI and SIDBI score highest** because their notices were opened. SIDBI Grade B and most SBI specialist posts still have no cutoffs at all.
- **RBI, NABARD and the insurers cannot pass 50** until their documents are opened, whatever the number of secondary sources.
- **RBI Grade A loses 15 points for cutoffs** that cannot exist before its first exam on 2027-01-18.
- **Two exams with the same score can have different gaps.** Read the row, not only the total.
- INFERRED pay estimates earn no marks, because they are not evidence.

**To recalculate:** change the cell in the report's evidence table, set the mark from the table above, and apply the formula. The largest gains come from opening the RBI and NABARD notices listed in [RESEARCH_GAPS.md](RESEARCH_GAPS.md).
