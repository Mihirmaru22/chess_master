# Data files: how to load and update them

Eleven CSV files hold the facts behind the reports in the parent folder. `schema.json` describes every file, column, type, allowed value and key. Rows were last checked on 2026-12-23, except nine SEBI rows in `exam_stages.csv` checked on 2026-12-24.

| File | One row is | Rows | Key |
|---|---|---|---|
| `exams.csv` | One row per exam, stream or post family | 87 | `exam_id` |
| `eligibility.csv` | Eligibility rules for one exam and cycle | 91 | `exam_id`, `cycle` |
| `exam_stages.csv` | One row per paper or section, by cycle | 536 | `exam_id`, `cycle`, `row_no` |
| `vacancies.csv` | Posts by exam, cycle, region and version of the notice | 404 | `exam_id`, `cycle`, `region`, `version` |
| `cutoffs.csv` | One mark per row | 895 | `exam_id`, `cycle`, `region`, `stage`, `section`, `category`, `measure`, `variant`, `max_marks` |
| `applicants.csv` | Applicants and the selection funnel | 265 | `exam_id`, `cycle`, `scope`, `metric`, `variant` |
| `calendar_events.csv` | Dates by exam and cycle | 563 | `exam_id`, `cycle`, `event_type`, `part` |
| `salary.csv` | Pay figures | 274 | `exam_id`, `item` |
| `topic_exam_matrix.csv` | 81 topic or section rows by 13 exams, 1,053 cells | 1,053 | `section`, `topic`, `exam_id` |
| `topic_time_estimates.csv` | Study-hour estimates for one topic, block, test or paper | 73 | `section`, `topic` |
| `sources.csv` | One distinct source URL | 874 | `source_id` |

The last two files have no `exam_id`. Join `sources.csv` to the others on `url` = `source_url`.

## Read these rules before using a number

1. **An empty cell means unknown or not applicable.** It never means zero. Rows labelled `NOT-FOUND` record that a value was looked for and not found.
2. **`verification_label` says how far to trust the row.** `VERIFIED-OFFICIAL` means the official document was opened. `REPORTED-T3` covers coaching and news sites, and also official text seen only as a search extract; the `notes` column says which.
3. **`CONFLICT` rows come one per value.** Show them together or not at all. Do not average them or pick one silently. The `variant`, `version` or `part` column tells them apart.
4. **Compare cutoffs only inside one `pattern_group` and one `section`.** Marks from different groups come from papers with different totals, sections or timing.
5. **Never compare pay across `money_type`.** Basic, gross, in-hand and CTC are different things. In-hand figures here are estimates (`INFERRED`) or conflicting claims.
6. **`calendar_events.status` has three values.** `confirmed` is a date fixed by an official notice for a cycle in progress, `historical` is past, and `tentative` is anything not fixed. A confirmed date can still carry `REPORTED-T3` if the official text was seen only as an extract.
7. **`parent_exam_id` in `exams.csv` points to an umbrella record** (SEBI Grade A, NABARD Grade A, SIDBI Grade A). Shared dates, totals and structure sit on the parent. If a stream has no row in a file, look up its parent.
8. **`topic_exam_matrix.csv` has 1,053 cells:** 81 rows by 13 exams. Seven rows only say whether a section exists (`row_type` = `section`); 74 are topics. `unverified` does not mean absent. `source_url` gives the exam's main document for the cell, or the first of several analyses.
9. **`topic_time_estimates.csv` holds estimates only.** Every row is `INFERRED`. `sound_` columns assume Class 12 mathematics and aptitude practice; `weak_` columns assume a restart from the basics. Do not add mastery hours to exam-ready hours without saying so. Totals in the report were rounded after adding, so sums of these rows can differ by a few hours.
10. **`sources.csv` labels the source, not every claim from it.** `evidence` separates official pages that were opened from those seen only as search extracts.

## Load

Python, standard library only:

```python
import csv, json

schema = json.load(open("schema.json", encoding="utf-8"))
tables = {}
for name in schema["files"]:
    with open(name, encoding="utf-8", newline="") as f:
        tables[name] = list(csv.DictReader(f))

# SBI PO prelims cutoffs that can be compared with each other
rows = [r for r in tables["cutoffs.csv"]
        if r["pattern_group"] == "SBI_PO-PRE-40/30/30"
        and r["section"] == "Overall" and r["category"] in ("UR", "OBC")]
```

In pandas, read everything as text first, so that cycle names such as `2026` and empty cells survive:

```python
import pandas as pd
cutoffs = pd.read_csv("cutoffs.csv", dtype=str, keep_default_na=False)
```

In a database, load `exams.csv` first. Every other file has a foreign key to `exams.exam_id`, except `sources.csv` and `topic_time_estimates.csv`, which stand alone. Do not make `source_url` a strict foreign key: some rows have no link.

## Update

1. **Find the source first.** Open the official notice. If it cannot be opened, the label is `REPORTED-T3` or lower.
2. **Add or change the row**, with `source_url`, `last_verified` and a short note. Use ISO dates (`2027-01-18`). If only the month is known, leave `start_date` empty and fill `period` (`2027-01`) and `date_precision` (`month`).
3. **Do not overwrite history.** A new cycle gets new rows. A changed vacancy count gets a new `version`. A second cutoff list gets a new `variant`.
4. **Move dates forward by rule:** `tentative` to `confirmed` when an official notice fixes the date, then to `historical` once the date has passed. The full procedure is in [RECRUITMENT_CALENDAR.md](../RECRUITMENT_CALENDAR.md).
5. **Raise a label only after opening the official document.** Lowering a label needs a note.
6. **Start a new `pattern_group`** whenever questions, marks, sections or timing change.
7. **Check before saving:** header order as in `schema.json`; keys unique; every `exam_id` present in `exams.csv`; every `source_url` present in `sources.csv`; dates valid; numbers plain, with no commas or currency signs; labels and other listed columns inside their allowed values. Then update the row counts in `schema.json`.

## Known limits

- Official applicant counts exist only for IBPS PO, IBPS clerks (older years) and SEBI. Other counts are third-party, conflicting or missing.
- Cutoffs for SBI, IBPS and RRB exams are all third-party reports, because the official figures sit behind candidate logins or protected viewers.
- NABARD and most RBI official documents were seen only as search extracts.
- Smaller institutions have one round of detail, not a history.
- Some conflicting values have no link, because the research notes did not record one. Their notes say so.
