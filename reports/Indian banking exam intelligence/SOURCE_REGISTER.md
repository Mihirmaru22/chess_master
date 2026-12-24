---
title: "Source register: every source used, by organisation"
last_verified: 2026-12-23
recruitment_cycles_covered: "Sources for all cycles in the repository, 2015 to 2026-27"
stability_class: "B: links to notices move or expire; the record of what was read is A"
next_review_trigger: "Any new notification or corrigendum; any document upgraded after being opened; a broken link"
---

# Source register

**The repository rests on 874 distinct sources, of which 250 are official documents that were opened and read.** Those 250 come from only four organisations: SBI, IBPS, SEBI and SIDBI. RBI, NABARD, the insurers and the smaller regulators have no opened document of their own here, so check them first before acting.

## Counts by label

| Label | Sources | Share | Meaning for a source |
|---|---|---|---|
| REPORTED-T3 | 558 | 64% | Secondary source, **or an official page seen only as a search extract** |
| VERIFIED-OFFICIAL | 250 | 29% | The official document or page was opened and read |
| RECONSTRUCTED | 38 | 4% | A memory-based account of a paper |
| ANECDOTAL-T4 | 25 | 3% | Forum post, review, union or personal account |
| CONFLICT | 3 | under 1% | A page whose claim is disputed and unsupported elsewhere |
| **Total** | **874** | 100% | |

**REPORTED-T3 is a mixed group.** Of its 558 sources, **143 are official pages or PDFs that were seen only as search extracts**, mainly because the site timed out, showed a CAPTCHA or was refused by the network. The other 415 are coaching, news and reference sites. An official address in the URL column therefore does not mean that the document was read. The `evidence` column in [sources.csv](data/sources.csv) separates the two.

Official sources seen only as extracts, by organisation: Reserve Bank of India 24, NABARD 24, National Commission for Backward Classes 8, IDBI Bank 5, IFSCA 5, NIACL 5, EXIM Bank 4, LIC 4, PFRDA 4, Government of Gujarat 4, IBPS 3, IBPS registration portal 3, ECGC 3, Gujarat Gramin Bank 3, Indian Bank 3, IRDAI 3, NHB 3, NICL 3, Press Information Bureau 3, State Bank of India 2, UCO Bank 2, Department of Financial Services 2, Department of Personnel and Training 2, Supreme Court of India 2, SIDBI 1, Andhra Pradesh Grameena Bank 1, Bank of India 1, Bank of Maharashtra 1, Central Bank of India 1, DICGC 1, GIC Re 1, IBBI 1, Meghalaya Rural Bank 1, NaBFID 1, NPCI 1, NPS Trust 1, Punjab National Bank 1, Sainik Sahakari Bank 1, Tamil Nadu Grama Bank 1, All India Radio 1, India government services portal 1, Ministry of Education 1, Ministry of Social Justice and Empowerment 1.

| Part | Sources |
|---|---|
| A. Recruiting organisations and banks | 368 |
| B. Government bodies, courts and official portals | 25 |
| C. Coaching, news, research and personal sources | 481 |

## How to read this file

- **One row is one URL.** Links that differ only by "www", a trailing slash, percent-encoding or a time stamp were merged. The label of a merged row is the lowest that any note gives it.
- **The label belongs to the source, not to every claim taken from it.** A claim can carry a lower label, such as INFERRED or CONFLICT, in the document that uses it.
- **Claim** is shortened. Where a source was only linked inline in the notes, it shows the section that uses it.
- **Title** reads "title not captured" where the notes recorded none; the words of the address are given instead.
- **Published** and **Recruitment year** show "-" where the notes recorded nothing. 448 sources have no publication date. No date was guessed.
- **Accessed** is the research round, 2026-12-23, for all sources.
- **Conflict** carries the note's own remark. IDs inside it belong to the note named beside them.
- A fact check on 2026-12-24 compared 187 facts with official PDFs, including the two SEBI handouts now used for `exam_stages.csv`. It did not review this register. See [the policy](DATA_VERIFICATION_AND_UPDATE_POLICY.md#9-independent-fact-check).
- Third-party pages were read through search results, not opened. Memory-based papers were not opened or counted.
- The same rows, with `source_type`, `evidence` and `used_in`, are in [data/sources.csv](data/sources.csv). To replace a source, follow [DATA_VERIFICATION_AND_UPDATE_POLICY.md](DATA_VERIFICATION_AND_UPDATE_POLICY.md).

## A. Recruiting organisations and banks

### State Bank of India (82)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0001 | 2025 results | Final - title not captured; address reads "19122025 SBIPO RESULT 2025 25 15 COL FORMAT (1)" | [open](https://sbi.bank.in/documents/77530/52947104/19122025-SBIPO-RESULT-2025-25-15-COL-FORMAT+%281%29.pdf/676b6ad1-999c-cc50-00e3-7e83ea16c5d6) | State Bank of India | 06.11 / 18.12.2025 | 2025-26 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0002 | 2025 results | Main - title not captured; address reads "SBIPO2025 Main WTRESULT 15 columns" | [open](https://sbi.bank.in/documents/77530/52947104/SBIPO2025-Main-WTRESULT-15+columns.pdf/40d26751-4e5a-cef0-4dee-6f621893a3c9) | State Bank of India | 06.11 / 18.12.2025 | 2025-26 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0003 | Provident fund | SBI Employees' PF Regulations | [open](https://sbi.bank.in/documents/17826/3007319/2602201723SBI+Employees+Provident+Fund+Regulations+-+2015.pdf/0dec1525-f86d-c30d-051c-162bdd46bad2?t=1627554650763) | State Bank of India | 2015 | - | 2026-12-23 | VERIFIED-OFFICIAL | later amendments not checked |
| 0004 | PO 2020 rules | PO 2020 ad | [open](https://sbi.bank.in/documents/77530/400725/13112020_PO+2020+-+Detailed+Advertisement+-+English.pdf/3795d355-7798-1923-955d-52bd59277758) | State Bank of India | 2020-11-13 | 2020-21 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0005 | JA 2021–2023 | 2021 - title not captured; address reads "060421 Detailed Advertisement JA 2021" | [open](https://sbi.bank.in/documents/77530/11154687/060421-Detailed_Advertisement_JA_2021.pdf/df0c82ff-afdd-0ab5-af90-027b7fb90818) | State Bank of India | 2021–2023 | 2021–2023 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0006 | JA 2021–2023 | 2022 - title not captured; address reads "060922 JA 2022 Detailed Advt" | [open](https://sbi.bank.in/documents/77530/25386736/060922-JA+2022-Detailed+Advt.pdf) | State Bank of India | 2021–2023 | 2021–2023 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0007 | JA 2021–2023 | 2023 - title not captured; address reads "161123 JA 2023 Detailed Advt" | [open](https://sbi.bank.in/documents/77530/36548767/161123-JA+2023-Detailed+Advt.pdf/926d28be-7df8-36f3-7113-344404668498) | State Bank of India | 2021–2023 | 2021–2023 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0008 | CBO earlier cycles | 2021 - title not captured; address reads "081221 CBO 21 Final Detailed Advt ENG (1)" | [open](https://sbi.bank.in/documents/77530/11154687/081221-CBO-21+Final+Detailed+Advt+ENG+%281%29.pdf/9f74063c-7b39-4cea-c0ae-5b30dd85fe30) | State Bank of India | 2021–2025 | 2021–2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0009 | CBO earlier cycles | 2022 - title not captured; address reads "17102022 Final Advertisement" | [open](https://sbi.bank.in/documents/77530/25386736/17102022_Final+Advertisement.pdf/0399e3a4-4e16-af69-c270-f61c385d01a6) | State Bank of India | 2021–2025 | 2021–2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0010 | CBO earlier cycles | 2023 - title not captured; address reads "212223 Final Advertisement" | [open](https://sbi.bank.in/documents/77530/36548767/212223-Final+Advertisement.pdf/3a3945e6-d8ee-fc51-8992-99d0ff942541) | State Bank of India | 2021–2025 | 2021–2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0011 | CBO earlier cycles | 2025 - title not captured; address reads "CBO advt final" | [open](https://sbi.bank.in/documents/77530/52947104/CBO+advt+final.pdf/b4d458c6-020e-d611-1814-479c5bad24ac) | State Bank of India | 2021–2025 | 2021–2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0012 | CBO earlier cycles | 2025 interview list | [open](https://sbi.bank.in/documents/77530/52947104/cbo-2025-wtqual_SCREENED-15+FORMAT.pdf/c5e6a3f7-93d3-7a93-7b96-6650852a87d9) | State Bank of India | 2021–2025 | 2021–2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0013 | CBO earlier cycles | 2025 result | [open](https://sbi.bank.in/documents/77530/52947104/CBO_RESULT-2025-26-15-COLUMNS.pdf/2fff40d3-d71b-36ee-c8a1-065348043b7b) | State Bank of India | 2021–2025 | 2021–2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0014 | Pension cut-off, gratuity | Handbook for Retiring Officials | [open](https://sbi.bank.in/documents/16012/34406851/030323-Handbook+for+Retiring+Officials.pdf/4af52e19-1853-db9f-3efc-8464a2d9c9ee?t=1677824112239) | State Bank of India | 2023-03 | - | 2026-12-23 | VERIFIED-OFFICIAL | may be dated |
| 0015 | Officer scales, DA rule, allowances, NPS, leave, fitment | e-Circular on 9th Joint Note | [open](https://sbi.bank.in/documents/17826/21606/050924-e-CIRCULAR+9TH+JOINT+NOTE+SALARY+REVISION+OF+OFFICERS.pdf/44a8586d-f728-aa1a-e472-d7dac62ab401?t=1725517531955) | State Bank of India | 2024-06-18 | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0016 | Clerk scales, allowances, special pay, NPS | Award staff salary revision circular | [open](https://sbi.bank.in/documents/17826/21606/050924-12th+BPS+circular.pdf/00f2f26a-92a4-cdbc-0fdd-cd6f2b70c661?t=1725517722562) | State Bank of India | 2024-07-15 | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0017 | Bank IT duties by area; entry post terms; AM/DM Systems 2024 | SCO advertisement CRPD/SCO/2024-25/15 | [open](https://sbi.bank.in/documents/77530/43947057/130924-DETAIL+ADV_GITC+REGULAR_SCO_2024-25_15.pdf/0cc2be40-6407-ecdb-3099-effd169f7709?t=1726224993068) | State Bank of India | 2024-09 | 2024-25 | 2026-12-23 | VERIFIED-OFFICIAL | older cycle |
| 0018 | PO 2024-25 rules | PO ad 2024-25/22 | [open](https://sbi.bank.in/documents/77530/43947057/261220241932-1_Detailed_Adv.2024_27.12.2024.pdf/dfe093da-d25c-8cc5-67df-cf29f3f61645) | State Bank of India | 2024-12-27 | 2024-25 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0019 | Senior IT infrastructure duties | SCO advertisement CRPD/SCO/2024-25/30 | [open](https://sbi.bank.in/documents/77530/43947057/FINAL+ADVERTISEMENT_ADV_CRPD_SCO_2024-25_30-GITC.pdf/e434b7da-3f83-5dc2-5c75-cc1c3f09c0b9?t=1738931930574) | State Bank of India | 2025-02 | 2024-25 | 2026-12-23 | VERIFIED-OFFICIAL | contract senior post |
| 0020 | 2025 Prelims dates | PO Prelims-date notice | [open](https://sbi.bank.in/documents/77530/43947057/notice+for+PE+Dates.pdf/eae033a2-aef6-720f-9cbd-e857caf053ab) | State Bank of India | 2025-02-17 | 2024-25 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0021 | PO 2025 rules | PO ad 2025-26/04 | [open](https://sbi.bank.in/documents/77530/52947104/1_Detailed_Adv.2025_23.06.2025.pdf/54ca0942-3de1-afc4-45e8-f679fc552e7b) | State Bank of India | 2025-06-23 | 2025-26 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0022 | Descriptive change | PO 2025 corrigendum | [open](https://sbi.bank.in/documents/77530/0/corrigendum.pdf/98dc9b0d-9edb-7756-11ef-cd945e8bef42) | State Bank of India | 2025-09-04 | 2025-26 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0023 | Customer Relationship Executive contract, CRPD/SCO/2025-26/17 | title not captured; address reads "1 Advertisement Wealth MGMT 02.12.2025" | [open](https://sbi.bank.in/documents/77530/52947104/1_Advertisement+_Wealth+MGMT_02.12.2025.pdf/2788f63d-697c-ee09-2fb0-1c6502d171a7) | State Bank of India | 2025-12-02 | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0024 | Circle Based Officer mobility; CBO 2026 rules | CBO advertisement CRPD/CBO/2025-26/18 | [open](https://sbi.bank.in/documents/77530/52947104/28012026_Advertisement+-+Final.pdf/3b8a2b1b-2c63-14d0-0938-bd66727dad43?t=1769602529122) | State Bank of India | 2026-01-29 | 2025-26 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0025 | Salary clause removed | CBO corrigendum | [open](https://sbi.bank.in/documents/77530/0/11022026_Corrigendum.pdf/12908b56-4532-ba57-0564-c72a6498fdee) | State Bank of India | 2026-02-11 | 2025-26 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0026 | SBI PO training, bond, transfer clause | Same advertisement, Hindi | [open](https://sbi.bank.in/documents/77530/57941334/23062026_SBI+_+Detailed+Advt.+PO+26-27_09+-+Hindi.pdf/0f0ff4e1-2ef6-1e3f-719f-bb95ec1a2e13?t=1782216346313) | State Bank of India | 2026-06 | 2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | as J1 (IDs as in jobs_careers.md) |
| 0027 | SBI PO bond, probation; SBI OBC rules, fee, attempts; PO pay, CTC, bond; All PO 2026 rules | PO advertisement CRPD/PO/2026-27/09, English | [open](https://sbi.bank.in/documents/77530/57941/18062026_1_Detailed_Adv.2026.pdf/1f1a9532-8a2f-6e59-08a0-616d62a497b1?t=1781759726353) | State Bank of India | 2026-06-18 | 2026-27; 2026 | 2026-12-23 | VERIFIED-OFFICIAL | English "may be" two years; Hindi firmer |
| 0028 | CIBIL clause removed | PO corrigendum | [open](https://sbi.bank.in/documents/77530/57941334/02072026_Corrigendum.pdf/91948119-6985-546d-92d8-b23b0ccf8f8b) | State Bank of India | 2026-07-01 | 2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0029 | Prelims samples; Topic map; Pace, rules, difficulty; Syllabus wording | PO Prelims booklet | [open](https://sbi.bank.in/documents/77530/57941334/22072026_SBI+%28PO%29+PRE+IH+Eng+2026.pdf/5518888e-7662-47a8-e916-00b1957ca830) | State Bank of India | 2026-07-22 | 2026-27; 2026 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0030 | Junior Associate duties, transfer, probation; JA basic and gross; JA 2026 rules, state table; Topic map | JA advertisement | [open](https://sbi.bank.in/webfiles/uploads/files_2627/08/JA_2026_Detailed_Advt_Eng.pdf) | State Bank of India | 2026-08-11 | 2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0031 | Prelims result | PO 2026 Prelims result | [open](https://sbi.bank.in/webfiles/uploads/files_2627/08/SBIPO2026-Prelims-WTRESULT-15_columns.pdf) | State Bank of India | 2026-08-28 | 2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0032 | Mains structure, samples; Topic map; Pace, rules, difficulty | PO Mains booklet | [open](https://sbi.bank.in/documents/77530/59067274/02092026SBIPOMainsEnglish.pdf) | State Bank of India | 2026-09-02 | 2026-27; 2026 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0033 | Mains result | PO 2026 Main result | [open](https://sbi.bank.in/webfiles/uploads/files_2627/10/SBIPO2026-Main-WTRESULT-15_columns.pdf) | State Bank of India | 2026-10-14 | 2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0034 | Topic map | SBI Junior Associate mains information handout | [open](https://sbi.bank.in/webfiles/uploads/files_2627/11/SBI_Junior_Associates_Mains_IH_Eng_2026_27_17.pdf) | State Bank of India | 2026-11 (URL path) | 2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0035 | 2024-25 results | Final - title not captured; address reads "SBIPO RESULT 2024 25 15 COL FORMAT" | [open](https://sbi.bank.in/documents/77530/43947057/SBIPO-RESULT-2024-25-15-COL-FORMAT.pdf/d9e10a8d-278a-901e-fc64-e357f8a43b8d) | State Bank of India | 21.05 / 12.06.2025 | 2024-25 | 2026-12-23 | VERIFIED-OFFICIAL | 875 is low |
| 0036 | 2024-25 results | Main - title not captured; address reads "SBIPO2024 Main WTRESULT 15 columns" | [open](https://sbi.bank.in/documents/77530/52947104/SBIPO2024-Main-WTRESULT-15+columns.pdf/6689270d-d6d3-5d6c-1798-3844e7db6759) | State Bank of India | 21.05 / 12.06.2025 | 2024-25 | 2026-12-23 | VERIFIED-OFFICIAL | 875 is low |
| 0037 | JA backlog drive | title not captured; address reads "JA 2026 Backlog Detailed Advt Eng" | [open](https://sbi.bank.in/webfiles/uploads/files_2627/08/JA_2026_Backlog_Detailed_Advt_Eng.pdf) | State Bank of India | Aug / Nov 2026 | 2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0038 | JA backlog drive | result - title not captured; address reads "Junior Associates SPLDRIVE 2025 26 RESULT 15 FORMAT" | [open](https://sbi.bank.in/webfiles/uploads/files_2627/11/Junior_Associates-SPLDRIVE-2025-26-RESULT-15_FORMAT.pdf) | State Bank of India | Aug / Nov 2026 | 2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0039 | JA 2025 | result - title not captured; address reads "27022026 Junior Associates mains 2025 RESULT 15 FORMAT" | [open](https://sbi.bank.in/documents/77530/52947104/27022026_Junior+Associates-mains-2025-RESULT-15+FORMAT.pdf/e4e8f7b3-d429-a855-3000-142dfdb5295b) | State Bank of India | Aug 2025 / Feb 2026 | 2025-26 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0040 | JA 2025 | title not captured; address reads "JA 2025 Detailed Advt" | [open](https://sbi.bank.in/documents/77530/52947104/JA+2025+-Detailed+Advt.pdf/8f7ff18f-1972-21c8-9212-5a8cf85a7099) | State Bank of India | Aug 2025 / Feb 2026 | 2025-26 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0041 | JA 2024 | title not captured; address reads "16122024 JA 2024 Detailed Advt" | [open](https://sbi.bank.in/documents/77530/43947057/16122024_JA+2024+-Detailed+Advt.pdf/6b16e166-78df-2cc9-36a0-3680682d6434) | State Bank of India | Dec 2024 / Jun 2025 | 2024-25 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0042 | JA 2024 | result - title not captured; address reads "Junior Associates mains 2024 RESULT 15 FORMAT" | [open](https://sbi.bank.in/documents/77530/52947104/Junior+Associates-mains-2024-RESULT-15+FORMAT.pdf/2be30817-a971-8bca-74ff-3f1274a37079) | State Bank of India | Dec 2024 / Jun 2025 | 2024-25 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0043 | CBO 2026 rules | result - title not captured; address reads "CBO RESULT 2025 26 18 15 COLUMNS" | [open](https://sbi.bank.in/csfile/CBO_RESULT-2025-26_18-15-COLUMNS.pdf) | State Bank of India | Jan / Jul 2026 | 2025-26 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0044 | Apprentices 2026 | title not captured; address reads "19052026 ENGAGEMENT OF APPRENTICE 2026 ADVERTISEMENT CRPD APPR 2026 27 07" | [open](https://sbi.bank.in/documents/77530/57941334/19052026_ENGAGEMENT+OF+APPRENTICE+2026+ADVERTISEMENT+CRPD_APPR_2026-27_07.pdf/fa9015ff-2268-a829-f9e8-8c1b5d55e126) | State Bank of India | May / Aug 2026 | 2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0045 | Apprentices 2026 | result - title not captured; address reads "Apprentices 2026 RESULT 15 FORMAT" | [open](https://sbi.bank.in/webfiles/uploads/files_2627/Apprentices-2026-RESULT-15-FORMAT.pdf) | State Bank of India | May / Aug 2026 | 2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0046 | PO 2021 rules, results | title not captured; address reads "041021 Final Advertisement PO 21 22" | [open](https://sbi.bank.in/documents/77530/11154687/041021-Final+Advertisement+PO+21-22.pdf/61eb5452-c5e8-e057-e460-1e89486812d8) | State Bank of India | Oct 2021–Mar 2022 | 2021-22 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0047 | PO 2021 rules, results | Final - title not captured; address reads "15032022 SBIPO RESULT 2021 22 15 COL FORMAT" | [open](https://sbi.bank.in/documents/77530/11154687/15032022_SBIPO-RESULT-2021-22-15-COL-FORMAT.pdf/c9c2d3ab-bada-5edd-3851-2afc2d0775fe) | State Bank of India | Oct 2021–Mar 2022 | 2021-22 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0048 | PO 2021 rules, results | Main - title not captured; address reads "25012022 SBIPO2021 Main WTRESULT 15 columns new" | [open](https://sbi.bank.in/documents/77530/11154687/25012022_SBIPO2021-Main-WTRESULT-15+columns_new.pdf/e8be0920-cbdf-5e91-e029-15ac45e985e2) | State Bank of India | Oct 2021–Mar 2022 | 2021-22 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0049 | Phase III dates | title not captured; address reads "Important Notice for Psychometric Test" | [open](https://sbi.bank.in/webfiles/uploads/files_2627/10/Important_Notice_for_Psychometric_Test.pdf) | State Bank of India | Oct–Nov 2026 | 2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0050 | Phase III dates | title not captured; address reads "Notice" | [open](https://sbi.bank.in/webfiles/uploads/files_2627/10/Notice.pdf) | State Bank of India | Oct–Nov 2026 | 2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0051 | Phase III dates | title not captured; address reads "Notice for Psychometric Test" | [open](https://sbi.bank.in/webfiles/uploads/files_2627/11/Notice_for_Psychometric_Test.pdf) | State Bank of India | Oct–Nov 2026 | 2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0052 | PO 2022 rules, results | Main - title not captured; address reads "100323 SBIPO2022 Main WTRESULT 15 columns" | [open](https://sbi.bank.in/documents/77530/25386736/100323-SBIPO2022-Main-WTRESULT-15+columns.pdf/37221fdf-e2f1-b8ee-ff76-0482b935b90c) | State Bank of India | Sep 2022–Apr 2023 | 2022-23 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0053 | PO 2022 rules, results | title not captured; address reads "220922 Revised detailed Advt. English PO 22 23 21.09.2022 final" | [open](https://sbi.bank.in/documents/77530/25386736/220922-Revised_detailed+Advt.+English+PO+22-23_21.09.2022_final.pdf/d2a2b4af-c2e9-2184-a004-cc117623bbfa) | State Bank of India | Sep 2022–Apr 2023 | 2022-23 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0054 | PO 2022 rules, results | Final - title not captured; address reads "180423 SBIPO RESULT 2022 23 15 COL FORMAT" | [open](https://sbi.bank.in/documents/77530/36548767/180423-SBIPO-RESULT-2022-23-15-COL-FORMAT.pdf/6bf919da-a4b5-bd28-2c41-0d345cfe97b0) | State Bank of India | Sep 2022–Apr 2023 | 2022-23 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0055 | PO 2023 rules, results | title not captured; address reads "060923 1 detailed Advt. English PO 23 24 07.09.2023" | [open](https://sbi.bank.in/documents/77530/36548767/060923-1_detailed+Advt.+English+PO+23-24_07.09.2023.pdf/9c9b6e4b-9fdd-df11-3194-d40cdb336aac) | State Bank of India | Sep 2023–Mar 2024 | 2023-24 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0056 | PO 2023 rules, results | Final - title not captured; address reads "190324 SBIPO RESULT 2023 24 15 COL FORMAT" | [open](https://sbi.bank.in/documents/77530/36548767/190324-SBIPO-RESULT-2023-24-15-COL-FORMAT.pdf/95e6d6ab-834b-8198-48b9-17280ab8862f) | State Bank of India | Sep 2023–Mar 2024 | 2023-24 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0057 | PO 2023 rules, results | Main - title not captured; address reads "110120241124 SBIPO2023 Main WTRESULT 15 columns" | [open](https://sbi.bank.in/documents/77530/40748920/110120241124-SBIPO2023-Main-WTRESULT-15+columns.pdf/83511744-4d86-f1d2-a284-419a51131ca7) | State Bank of India | Sep 2023–Mar 2024 | 2023-24 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0058 | AM/DM Systems 2024 | shortlist | [open](https://sbi.bank.in/documents/77530/43947057/26122024_SCO_15_AM_RESULT-15+FORMAT.pdf/20ae82d5-3a2b-258d-ece7-a6c8d75a92b0) | State Bank of India | Sep 2024–Mar 2025 | 2024-25 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0059 | AM/DM Systems 2024 | final - title not captured; address reads "SCO 15 AM FINAL RESULT 15 FORMAT" | [open](https://sbi.bank.in/documents/77530/43947057/SCO_15_AM_FINAL_RESULT-15+FORMAT.pdf/c07e3d98-a582-e753-8ca3-c71175f321b3) | State Bank of India | Sep 2024–Mar 2025 | 2024-25 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0060 | SBI Specialist Cadre Officer (SCO) — IT, cyber security, data and systems: IT posts advertised in 2025-26 and 2026-27 | 2025-26/08 | [open](https://sbi.bank.in/documents/77530/0/Final_+Advertisement_+From+25.08.25to15.09.25.pdf/c4538eac-39e7-252f-7cfb-e71f25d54d0c) | State Bank of India | - | 2025-26/08 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0061 | SBI Specialist Cadre Officer (SCO) — IT, cyber security, data and systems: Earlier junior IT posts | title not captured; address reads "04022022 SCO 26 Asst.Mgr1.(NetwSecuSpl.) 2.(RoutSwit)" | [open](https://sbi.bank.in/documents/77530/11154687/04022022_SCO_26_Asst.Mgr1.%28NetwSecuSpl.%29+2.%28RoutSwit%29.pdf/a3c9bf01-ab35-d47e-684b-8c04b6b13d4a) | State Bank of India | - | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0062 | SBI Specialist Cadre Officer (SCO) — IT, cyber security, data and systems: Earlier junior IT posts | title not captured; address reads "300822 Detailed ADD SCO soft factory 31.08.2022" | [open](https://sbi.bank.in/documents/77530/25386736/300822-Detailed+ADD_SCO_soft+factory+_31.08.2022.pdf/0fb4c882-3d59-3346-20c1-f3f1505f1395) | State Bank of India | - | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0063 | SBI Specialist Cadre Officer (SCO) — IT, cyber security, data and systems: Earlier junior IT posts | title not captured; address reads "160923 1 FINAL Detailed Advertisement CRPD SCO 14 GITC 439" | [open](https://sbi.bank.in/documents/77530/36548767/160923-1-FINAL+Detailed+Advertisement+CRPD+SCO+14+GITC+439.pdf/6ec39741-fd38-5cff-35b8-77991f2b857e) | State Bank of India | - | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0064 | Other recurring SBI recruitment | title not captured; address reads "310823 ENGAGEMENT OF APPRENTICE 2023 ADVERTISEMENT CRPD APPR 2023 24 17" | [open](https://sbi.bank.in/documents/77530/36548767/310823-ENGAGEMENT+OF+APPRENTICE+2023+ADVERTISEMENT+CRPD_APPR_2023-24_17.pdf/fb7c7b06-3c72-4c55-cd2b-1c9bbc0307ce) | State Bank of India | - | 2023-24/17 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0065 | SBI Specialist Cadre Officer (SCO) — IT, cyber security, data and systems: IT posts advertised in 2025-26 and 2026-27 | 2025-26/22 | [open](https://sbi.bank.in/documents/77530/52947104/20012026_Final_ADV_CRPD_SCO_2025-26_22.pdf/8a966148-5ba7-8cbd-4eec-776c1a2ccc33) | State Bank of India | - | 2025-26/22 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0066 | SBI Specialist Cadre Officer (SCO) — IT, cyber security, data and systems: IT posts advertised in 2025-26 and 2026-27 | 2025-26/27 | [open](https://sbi.bank.in/documents/77530/52947104/23022026_ADV+CRPD_SCO_2025-26_27_23022026.pdf/d205d3d0-ecc5-9cdc-9637-9f384d830cb0) | State Bank of India | - | 2025-26/27 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0067 | SBI Specialist Cadre Officer (SCO) — IT, cyber security, data and systems: IT posts advertised in 2025-26 and 2026-27 | 2025-26/25 | [open](https://sbi.bank.in/documents/77530/52947104/23022026_ADV_CRPD_SCO_2025-26_25.pdf/f2aeb9da-551e-6821-6a53-75398852bde7) | State Bank of India | - | 2025-26/25 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0068 | SBI Specialist Cadre Officer (SCO) — IT, cyber security, data and systems: IT posts advertised in 2025-26 and 2026-27 | 2025-26/26 | [open](https://sbi.bank.in/documents/77530/52947104/23022026_ADV_CRPD_SCO_2025_26_26.pdf/e954c11c-7135-d23f-41de-82576964151c) | State Bank of India | - | 2025-26/26 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0069 | SBI Specialist Cadre Officer (SCO) — IT, cyber security, data and systems: IT posts advertised in 2025-26 and 2026-27 | title not captured; address reads "04092026 FINAL ADVT SCO 21 GROUP CISO" | [open](https://sbi.bank.in/documents/77530/57941334/04092026_FINAL+ADVT+SCO+_21_+GROUP+CISO.pdf/92a8bf33-5351-6edc-ff5b-0bd27b3a61cf) | State Bank of India | - | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0070 | SBI Specialist Cadre Officer (SCO) — IT, cyber security, data and systems: IT posts advertised in 2025-26 and 2026-27 | 2026-27/04 | [open](https://sbi.bank.in/documents/77530/57941334/13042026_Final_+ADV_CRPD_SCO_2026_27_04.pdf/54edf6e9-0b18-5b13-f950-ebf84f273dce) | State Bank of India | - | 2026-27/04 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0071 | SBI Specialist Cadre Officer (SCO) — IT, cyber security, data and systems: IT posts advertised in 2025-26 and 2026-27 | 2026-27/22 | [open](https://sbi.bank.in/documents/77530/57941334/16092026_ADV_CRPD_SCO_2026_27_22.pdf/6285a84d-5171-c301-5817-fe41b4a83cad) | State Bank of India | - | 2026-27/22 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0072 | SBI Specialist Cadre Officer (SCO) — IT, cyber security, data and systems: IT posts advertised in 2025-26 and 2026-27 | title not captured; address reads "17102026 Detail ADV CRPD SCO 2026 27 30" | [open](https://sbi.bank.in/documents/77530/57941334/17102026_Detail_ADV_CRPD_SCO_2026-27_30.pdf/226b6572-e6bd-2b73-f266-dc7db9b282bd) | State Bank of India | - | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0073 | SBI Specialist Cadre Officer (SCO) — IT, cyber security, data and systems: IT posts advertised in 2025-26 and 2026-27 | 2026-27/31 | [open](https://sbi.bank.in/documents/77530/57941334/20112026_Final_ADV_CRPD_SCO_2026-27_31.pdf/30ed8874-9669-c1eb-17bd-e8e4dfe534bb) | State Bank of India | - | 2026-27/31 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0074 | SBI Specialist Cadre Officer (SCO) — IT, cyber security, data and systems: Other SCO posts a non-specialist may see | 2026-27/15 | [open](https://sbi.bank.in/documents/77530/57941334/29082026_FINAL+ADVT+TFO+IBG_SCO+15.pdf/222db64b-91da-cbe8-c439-9af6b1dd06b2) | State Bank of India | - | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0075 | SBI Specialist Cadre Officer (SCO) — IT, cyber security, data and systems: IT posts advertised in 2025-26 and 2026-27 | 2026-27/11 | [open](https://sbi.bank.in/documents/77530/57941334/ADV_CRPD_SCO_2026-27_11+%281%29.pdf/474dbe0d-e408-720b-f412-3788a553105a) | State Bank of India | - | 2026-27/11 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0076 | SBI Specialist Cadre Officer (SCO) — IT, cyber security, data and systems: IT posts advertised in 2025-26 and 2026-27 | 2026-27/13 | [open](https://sbi.bank.in/documents/77530/57941334/FINAL++ADVT++CRPD_SCO_2026-27_13.pdf/64d9efd8-2a64-ad88-d4a1-0ae1a5e2fb4b) | State Bank of India | - | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0077 | SBI Specialist Cadre Officer (SCO) — IT, cyber security, data and systems: IT posts advertised in 2025-26 and 2026-27 | title not captured; address reads "FINAL ADVT SCO 35 (1)" | [open](https://sbi.bank.in/documents/77530/57941334/FINAL++ADVT+SCO+35++%281%29.pdf/7d8f73bd-bdec-6ff8-e50d-9dfea328a33e) | State Bank of India | - | 2026-27/35 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0078 | Leave, medical, loans | Best in class benefits | [open](https://sbi.bank.in/web/careers/best-in-class-benefits) | State Bank of India | - | - | 2026-12-23 | VERIFIED-OFFICIAL | old CTC figure |
| 0079 | SBI Probationary Officer (PO) | current openings | [open](https://sbi.bank.in/web/careers/current-openings) | State Bank of India | - | 2026-27/32 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0080 | SBI Probationary Officer (PO) | recruitment results | [open](https://sbi.bank.in/web/careers/recruitment-results) | State Bank of India | - | - | 2026-12-23 | REPORTED-T3 | Opening not recorded in the notes; kept at the lower label |
| 0081 | SBI Probationary Officer (PO) | archive - title not captured; address reads "recruitment results archive" | [open](https://sbi.bank.in/web/careers/recruitment-results-archive) | State Bank of India | - | 2020-21 | 2026-12-23 | REPORTED-T3 | Opening not recorded in the notes; kept at the lower label |
| 0082 | SBI Specialist Cadre Officer (SCO) — IT, cyber security, data and systems: Earlier junior IT posts | title not captured; address reads "21122020 Advt. SCO 2020 21 28" | [open](https://sbi.bank.in/webfiles/uploads/others/21122020_Advt.%20SCO-2020-21-28.pdf) | State Bank of India | - | 2020-21/28 | 2026-12-23 | VERIFIED-OFFICIAL | - |

### IBPS (67)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0083 | X vacancies, dates, pattern | Detailed advertisement CRP SPL-X | [open](https://www.ibps.in/wp-content/uploads/2024/01/DetailAdvtCRPSPLX.pdf) | IBPS | 2020-11-01 | 2020 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0084 | X Gujarat vacancies, dates | CRP RRBs-X notification | [open](https://www.ibps.in/wp-content/uploads/2024/01/Advt-_CRP-RRB-X_final_2206.pdf) | IBPS | 2021-06 | 2021 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0085 | PO-XI | Detailed Advertisement | [open](https://www.ibps.in/wp-content/uploads/2024/01/PO_XI_DA.pdf) | IBPS | 2021-10 | XI | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0086 | Clerk-XI | Advertisement | [open](https://www.ibps.in/wp-content/uploads/2024/01/CRP_CLERKS_XI_1232.pdf) | IBPS | 2021-10-06 | XI | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0087 | XI vacancies, dates, pattern | Detailed advertisement CRP SPL-XI | [open](https://www.ibps.in/wp-content/uploads/2024/01/DetailedAdvtCRPSPLXI.pdf) | IBPS | 2021-11-02 | 2021 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0088 | XI rules, vacancies | CRP RRBs-XI notification | [open](https://www.ibps.in/wp-content/uploads/2024/01/Advt-_CRP-RRB-XI_21.06.22.pdf) | IBPS | 2022-06-21 | 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0089 | Clerk-XII | Advertisement | [open](https://www.ibps.in/wp-content/uploads/2024/01/Final-Advt.-CRP-CLERKS-XII.pdf) | IBPS | 2022-06-30 | XII | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0090 | PO-XII | Revised Advertisement | [open](https://www.ibps.in/wp-content/uploads/2024/01/CRP_PO_XII_REV_ADVT.pdf) | IBPS | 2022-08 | XII | 2026-12-23 | VERIFIED-OFFICIAL | T3 6,432 |
| 0091 | XII vacancies, dates, pattern | Detailed advertisement CRP SPL-XII | [open](https://www.ibps.in/wp-content/uploads/Detailed-Advt.-CRP-SPL-XII.pdf) | IBPS | 2022-10-31 | 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0092 | PO-XIII | Detailed Notification | [open](https://www.ibps.in/wp-content/uploads/2024/01/Detailed_Notification_CRP_PO_XIII.pdf) | IBPS | 2023 | XIII | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0093 | XII rules, vacancies | CRP RRBs-XII notification | [open](https://www.ibps.in/wp-content/uploads/2024/01/Final_ad_CRP-RRB-XII_updated_vacancies__20.6.23.pdf) | IBPS | 2023-06-20 | 2023 | 2026-12-23 | VERIFIED-OFFICIAL | T3 sites carry other, earlier or later, totals |
| 0094 | Clerk-XIII | Notification | [open](https://www.ibps.in/wp-content/uploads/Final-Notification_-CRP-CLERKS-XIII_updated_3.7.23.pdf) | IBPS | 2023-07 | XIII | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0095 | XIII vacancies, CIBIL and post-preference clauses | Detailed notification CRP SPL-XIII | [open](https://www.ibps.in/wp-content/uploads/2024/01/Detailed_Advt_CRP_SPL_XIII.pdf) | IBPS | 2023-07-31 | 2023 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0096 | XIII rules, vacancies | CRP RRBs-XIII notification | [open](https://www.ibps.in/wp-content/uploads/CRP-RRBs-XIII_notification_26.6.24-1.pdf) | IBPS | 2024-06-26 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0097 | XIII registration extended to 30.06.2024 | Corrigendum 27.06.2024 | [open](https://www.ibps.in/wp-content/uploads/Corrigendum-for-Extension.pdf) | IBPS | 2024-06-27 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0098 | Clerk-XIV | Notification | [open](https://www.ibps.in/wp-content/uploads/CRP_Clerks_XIV_Final_Notification_28.6.24.pdf) | IBPS | 2024-07-01 | XIV | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0099 | PO-XIV | Detailed Notification | [open](https://www.ibps.in/wp-content/uploads/Detailed-Notification_CRP-PO-XIV_7.8.24.pdf) | IBPS | 2024-08 | XIV | 2026-12-23 | VERIFIED-OFFICIAL | T3 4,455 |
| 0100 | XIV vacancies and pattern | Detailed notification CRP SPL-XIV | [open](https://www.ibps.in/wp-content/uploads/Detailed-Advt.-CRP-SPL-XIV_final-1.pdf) | IBPS | 2024-08-01 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0101 | Clerk renamed CSA | Corrigendum | [open](https://www.ibps.in/wp-content/uploads/Corrigendum-CRP-Clerks-XIV-28-10-2024.pdf) | IBPS | 2024-11-04 | XIV | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0102 | XV vacancies, pattern, credit clause | Detailed notification CRP SPL-XV | [open](https://www.ibps.in/wp-content/uploads/Detailed-Notification-CRP-SPL-XV_15.7.25.pdf) | IBPS | 2025-07-01 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | application close date disputed by S28 (IDs as in ibps_so.md) |
| 0103 | PO-XV rules, vacancies | Detailed Notification CRP PO/MT-XV | [open](https://www.ibps.in/wp-content/uploads/Detailed-Notification_CRP-PO-XV_10.7.25.pdf) | IBPS | 2025-07-01 | XV | 2026-12-23 | VERIFIED-OFFICIAL | T3 6,189 |
| 0104 | CSA-XV | Detailed Notification | [open](https://www.ibps.in/wp-content/uploads/DetailedNotification_CRP_CSA_XV_Final_for_Website_12.9.2025.pdf) | IBPS | 2025-08-01 | XV | 2026-12-23 | VERIFIED-OFFICIAL | Superseded by S30, S31 on vacancies (IDs as in ibps_po_csa.md) |
| 0105 | XIV registration extended to 28.09.2025 | Corrigendum 21.09.2025 | [open](https://www.ibps.in/wp-content/uploads/Corrigendum-for-Extension_CRP-RRBs-XIV.pdf) | IBPS | 2025-09-21 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0106 | XIV rules, vacancies | CRP RRBs-XIV notification 27.09.2025 | [open](https://www.ibps.in/wp-content/uploads/CRP-RRBs-XIV_Final_AD-27.09.25.pdf) | IBPS | 2025-09-27 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | Replaces version of 01.09.2025 |
| 0107 | CSA-XV update 1 | Vacancies as on 27.10.2025 | [open](https://www.ibps.in/wp-content/uploads/CRP-CSA_XV_BANKWISE_STATEWISE_VACANCY_27.10.25.pdf) | IBPS | 2025-10-27 | XV | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0108 | Update 2 notice | Corrigendum | [open](https://www.ibps.in/wp-content/uploads/Corrigendum-CRP-CSA-XV_Vacancy_update2_14.11.25.pdf) | IBPS | 2025-11-14 | XV | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0109 | CSA-XV update 2 | Vacancies as on 14.11.2025 | [open](https://www.ibps.in/wp-content/uploads/CRP-CSA_XV_BANKWISE_STATEWISE_VACANCY_14.11.2025.pdf) | IBPS | 2025-11-14 | XV | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0110 | Personality Test mode | Important Notice | [open](https://www.ibps.in/wp-content/uploads/NOTICE-FOR-PERSONALITY-TEST_CRP-PO-XV.pdf) | IBPS | 2025-12-11 | XV | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0111 | XIV process closed | Notice - title not captured; address reads "PO MT XIV Notice 15.1.2026" | [open](https://www.ibps.in/wp-content/uploads/PO-MT-XIV-Notice-15.1.2026.pdf) | IBPS | 2026-01-15 | XIV | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0112 | XIV allotment closed | Notice dated 15.01.2026 | [open](https://www.ibps.in/wp-content/uploads/SPL-XIV-Notice-15.1.2026.pdf) | IBPS | 2026-01-15 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0113 | 2026 exam dates; XV exam dates; XVI exam dates | Tentative Calendar 2026-27 | [open](https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf) | IBPS | 2026-01-16 | XVI; 2026 | 2026-12-23 | VERIFIED-OFFICIAL | tentative by its own terms |
| 0114 | XIV process closed | Notice - title not captured; address reads "CSA XIV Notice 2.3.2026" | [open](https://www.ibps.in/wp-content/uploads/CSA-XIV-Notice-2.3.2026.pdf) | IBPS | 2026-03-02 | XIV | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0115 | XVI eligibility, pattern, fees, interview, allotment, first vacancies; SO posting; no duty list; Same for SO; Topic map; Pace, rules, difficulty | Detailed Notification CRP SPL-XVI | [open](https://www.ibps.in/wp-content/uploads/Detailed-Notification-CRP-SPL-XVI_Final_V1_30.06.2026.pdf) | IBPS | 2026-07-01 | 2026; 2026-27; 2027-28 | 2026-12-23 | VERIFIED-OFFICIAL | Publication date also recorded as 2026-06-30 |
| 0116 | PO-XVI rules, first vacancies; IBPS PO posting; no bond clause; OBC rules, form, fee, own merit, verification; Topic map; Pace, rules, difficulty; Syllabus wording | Detailed Notification CRP PO/MT-XVI | [open](https://www.ibps.in/wp-content/uploads/Detailed-Notification_CRP-PO-XVI_Final_V1_30.06.2026.pdf) | IBPS | 2026-07-01 | XVI; 2026-27; 2026; 2027-28 | 2026-12-23 | VERIFIED-OFFICIAL | Vacancies superseded by S5 (IDs as in ibps_po_csa.md); Publication date also recorded as 2026-06-30 |
| 0117 | XVI vacancies, first update | Updated Annexure I | [open](https://www.ibps.in/wp-content/uploads/Annexure-I_Updated_As-on-20.07.2026.pdf) | IBPS | 2026-07-20 | 2026 | 2026-12-23 | VERIFIED-OFFICIAL | superseded by S11 (IDs as in ibps_so.md) |
| 0118 | Update 1 notice | Corrigendum | [open](https://www.ibps.in/wp-content/uploads/Corrigendum-CRP-PO_MT-XVI_Vacancy_Update1.pdf) | IBPS | 2026-07-20 | XVI | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0119 | 7,365 | Annexure I | [open](https://www.ibps.in/wp-content/uploads/CRP_PO_XVI_ANNEXURE-I_updated_20.07.2026.pdf) | IBPS | 2026-07-20 | XVI | 2026-12-23 | VERIFIED-OFFICIAL | Superseded by S5 (IDs as in ibps_po_csa.md) |
| 0120 | CSA-XVI rules, first vacancies; CSA State rule; Same for CSA; Topic map; Pace, rules, difficulty | Notification CRP CSA-XVI | [open](https://www.ibps.in/wp-content/uploads/Notification_CRP_CSA_XVI-Final.pdf) | IBPS | 2026-08-01 | XVI; 2026-27; 2026; 2027-28 | 2026-12-23 | VERIFIED-OFFICIAL | Vacancies superseded by S29; OBC form heading inconsistent (IDs as in ibps_po_csa.md) |
| 0121 | PwBD suitability | Important Notice | [open](https://www.ibps.in/wp-content/uploads/PO_MT_Notice.pdf) | IBPS | 2026-08-07 | XVI | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0122 | PwBD categories by post | Important notice for PwBD candidates, SPL-XVI | [open](https://www.ibps.in/wp-content/uploads/Notice-clarification-for-PwD.pdf) | IBPS | 2026-08-12 | 2026 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0123 | 7,565 | Annexure I | [open](https://www.ibps.in/wp-content/uploads/ANNEXURE-I_updated_25.08.2026.pdf) | IBPS | 2026-08-27 | XVI | 2026-12-23 | VERIFIED-OFFICIAL | Current |
| 0124 | Update 2 notice | Corrigendum | [open](https://www.ibps.in/wp-content/uploads/Corrigendum-CRP-PO_MT-XVI_Vacancy_Update2.pdf) | IBPS | 2026-08-27 | XVI | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0125 | Vacancies are indicative | Corrigendum dated 27.08.2026 | [open](https://www.ibps.in/wp-content/uploads/Corrigendum-CRP-SPL-XVI_Vacancy_Update2.pdf) | IBPS | 2026-08-27 | 2026 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0126 | XVI vacancies, latest | Updated Annexure I (headed 27.08.2026, file name 25.08.2026) | [open](https://www.ibps.in/wp-content/uploads/SPL_Annexure-I_Updated_As-on-25.08.2026.pdf) | IBPS | 2026-08-27 | 2026 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0127 | Earlier XV vacancy updates | Annexure I updated 09.09 / 15.09.2026 | [open](https://www.ibps.in/wp-content/uploads/Annexure-I_updated09.09.2026.pdf) | IBPS | 2026-09 | 2026 | 2026-12-23 | VERIFIED-OFFICIAL | Superseded |
| 0128 | Earlier XV vacancy updates | Annexure I updated 09.09 / 15.09.2026 | [open](https://www.ibps.in/wp-content/uploads/Annexure-I_updated_15.09.2026.pdf) | IBPS | 2026-09 | 2026 | 2026-12-23 | VERIFIED-OFFICIAL | Superseded |
| 0129 | XV eligibility, pattern, fees, allotment; RRB allotment, language; Same for RRB; No pay clause; Topic map; Pace, rules, difficulty | CRP RRBs-XV notification (Revised) | [open](https://www.ibps.in/wp-content/uploads/CRP-RRBs-XV-notification_Revised.pdf) | IBPS | 2026-09-01 | 2026; 2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | Vacancies superseded by S2 (IDs as in ibps_rrb.md) |
| 0130 | XV registration extended to 27.09.2026 | Corrigendum 21.09.2026 | [open](https://www.ibps.in/wp-content/uploads/Approved_Corrigendum-for-Extension_CRP-RRBs-XV-002.pdf) | IBPS | 2026-09-21 | 2026 | 2026-12-23 | VERIFIED-OFFICIAL | Silent on qualification date |
| 0131 | XV current vacancies | Annexure I updated 25.09.2026 | [open](https://www.ibps.in/wp-content/uploads/Annexure-I_updated_25.09.2026.pdf) | IBPS | 2026-09-25 | 2026 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0132 | 11,663; Gujarat 761 | Updated Annexure I | [open](https://www.ibps.in/wp-content/uploads/Annexure_Corrigendum_29.09.2026.pdf) | IBPS | 2026-09-29 | XVI | 2026-12-23 | VERIFIED-OFFICIAL | Current |
| 0133 | CSA-XVI update notice | Corrigendum | [open](https://www.ibps.in/wp-content/uploads/Corrigendum-CRP-CSA_XVI_29.09.2026.pdf) | IBPS | 2026-09-29 | XVI | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0134 | XIV reserve-list allotment 30.11.2026 | CRP RRBs-XIV page | [open](https://www.ibps.in/index.php/rural-bank-xiv/) | IBPS | 2026-11-30 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0135 | XV reserve list posts | Provisionally allotted candidates, SPL-XV reserve list | [open](https://www.ibps.in/index.php/crp-spl-xv-pdfdisplay-14dec26/) | IBPS | 2026-12-14 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0136 | XV Scale I prelims scores posted 18.12.2026 | CRP RRBs-XV page | [open](https://www.ibps.in/index.php/rural-bank-xv/) | IBPS | 2026-12-18 | 2026 | 2026-12-23 | VERIFIED-OFFICIAL | T3 result date 11.12.2026 is a separate event |
| 0137 | IBPS own posts: call letters and handouts 21 Dec 2026 | IBPS own posts | [open](https://www.ibps.in/index.php/careers/) | IBPS | 2026-12-21 | 2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0138 | Applicants | Growth page | [open](https://www.ibps.in/index.php/growth/) | IBPS | covers to 2022-23 | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0139 | XV reserve list | CSA-XV page | [open](https://www.ibps.in/index.php/clerical-cadre-xv/) | IBPS | live | XV | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0140 | CSA-XVI status | CSA-XVI page | [open](https://www.ibps.in/index.php/clerical-cadre-xvi/) | IBPS | live | XVI | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0141 | XV reserve-list date | PO/MT-XV page | [open](https://www.ibps.in/index.php/management-trainees-xv/) | IBPS | live | XV | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0142 | PO-XVI notices list | PO/MT-XVI page | [open](https://www.ibps.in/index.php/management-trainees-xvi/) | IBPS | live | XVI | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0143 | Other ongoing recruitments: windows for CRNSSBL, NSEL, IPPB, DPA, RBI; Closing date of the RBI officers' window | Other ongoing recruitments | [open](https://www.ibps.in/index.php/recruitment/) | IBPS | live 2026-12-23 | 2026 | 2026-12-23 | VERIFIED-OFFICIAL | DPA end date misprinted as 04-Jan-2026 |
| 0144 | XVI notices, interview call letter date | CRP Specialist Officer XVI page | [open](https://www.ibps.in/index.php/specialist-officers-xvi/) | IBPS | page, latest entry 16.12.2026 | 2026 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0145 | Exam record: CRP CSA-XVI (2026) | clerical cadre | [open](https://www.ibps.in/index.php/clerical-cadre/) | IBPS | - | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0146 | Exam record: CRP PO/MT-XVI (2026) | management trainees | [open](https://www.ibps.in/index.php/management-trainees/) | IBPS | - | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0147 | Officer Scale I (Assistant Manager) | title not captured; address reads "rural bank xi" | [open](https://www.ibps.in/index.php/rural-bank-xi/) | IBPS | - | - | 2026-12-23 | REPORTED-T3 | Opening not recorded in the notes; kept at the lower label |
| 0148 | Officer Scale I (Assistant Manager) | XII - title not captured; address reads "rural bank xii" | [open](https://www.ibps.in/index.php/rural-bank-xii/) | IBPS | - | - | 2026-12-23 | REPORTED-T3 | Opening not recorded in the notes; kept at the lower label |
| 0149 | Officer Scale I (Assistant Manager) | XIII - title not captured; address reads "rural bank xiii" | [open](https://www.ibps.in/index.php/rural-bank-xiii/) | IBPS | - | - | 2026-12-23 | REPORTED-T3 | Opening not recorded in the notes; kept at the lower label |

### IBPS registration portal (3)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0150 | "NSEL" is National Seeds Corporation | "NSEL" is National Seeds Corporation | [open](https://ibpsreg.ibps.in/nseclnove26/) | IBPS registration portal | 2026-12-09 | 2026 | 2026-12-23 | REPORTED-T3 | IBPS page prints "NSEL" |
| 0151 | The December 2026 officers recruitment: Grade A (Direct Recruit) - General, CSG cadre | IBPS portal | [open](https://ibpsreg.ibps.in/rbiocsgaug26/) | IBPS registration portal | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0152 | The December 2026 officers recruitment: Grade A (Direct Recruit) - General, CSG cadre | RBI how-to-apply document | [open](https://ibpsreg.ibps.in/rbiocsgaug26/uploads/loadpdf.php?file=k7m5p+fQ15e6vNTixNzMy97NnJt9sc%2FKYaao1bWrpok%3D&t=zLjIrOLC1Ni005njxc8%3D) | IBPS registration portal | - | - | 2026-12-23 | REPORTED-T3 | - |

### Reserve Bank of India (24)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0153 | Lateral posts | Advt 04/2025-26 | [open](https://rbidocs.rbi.org.in/rdocs/Content/PDFs/RECRUITMENTEXPERTS171220253937C8278F0C45A2B4EE5D51866EEEC1.PDF) | Reserve Bank of India | 2025-12-17 | 2025 | 2026-12-23 | REPORTED-T3 | post counts |
| 0154 | Assistant terms | Notice Id=4912 | [open](https://opportunities.rbi.org.in/scripts/bs_viewcontent.aspx?Id=4912) | Reserve Bank of India | 2026-02-16 | 2025 | 2026-12-23 | REPORTED-T3 | gross pay, office seats |
| 0155 | 2025 cutoffs | General result page | [open](https://www.rbi.org.in/Scripts/Result_Officers_GradeB_General_DR_2025.aspx) | Reserve Bank of India | 2026-03-24 | 2025 | 2026-12-23 | REPORTED-T3 | Phase I 77.50 vs 107.50 |
| 0156 | Grade B 2026 terms, pay, vacancies; Topic map | Notice Id=4997 | [open](https://opportunities.rbi.org.in/scripts/bs_viewcontent.aspx?Id=4997) | Reserve Bank of India | 2026-04-29 | 2026 | 2026-12-23 | REPORTED-T3 | 60 vs 61 posts |
| 0157 | 2026 cutoffs | General result page | [open](https://www.rbi.org.in/scripts/Result_Officers_Grade_B_General_DR_PY_2026.aspx) | Reserve Bank of India | 2026-10-15 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0158 | 2027 schedule | Class I calendar 2027 | [open](https://opportunities.rbi.org.in/downloads/Class_I_%28Officers%29_Annual_Recruitment_Calendar_2027.pdf) | Reserve Bank of India | 2026-10-22 | 2027 | 2026-12-23 | REPORTED-T3 | - |
| 0159 | Grade A terms, pay, vacancies | Notice Id=5241 | [open](https://www.rbi.org.in/scripts/Bs_viewcontent.aspx?Id=5241) | Reserve Bank of India | 2026-12-04 | 2026 | 2026-12-23 | REPORTED-T3 | SC/ST 45 vs 50% |
| 0160 | Grade A scheme; Topic map | Appendix II | [open](https://rbidocs.rbi.org.in/rdocs/content/pdfs/DARODR04122026_AP2.pdf) | Reserve Bank of India | 2026-12-04 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0161 | RBI Legal Officer gross ₹1,53,675 | RBI notice Id=4854 (page match assumed) | [open](https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=4854) | Reserve Bank of India | early 2026 | PY 2026 | 2026-12-23 | REPORTED-T3 | date assumed |
| 0162 | Grade B (Direct Recruit) - General | 2021 Phase II | [open](https://m.rbi.org.in/scripts/Result_RecOfficer_phaseII_Grade_B_Genral_2021.aspx) | Reserve Bank of India | - | PY 2021 | 2026-12-23 | REPORTED-T3 | - |
| 0163 | Grade B (Direct Recruit) - General | Id=3944 - title not captured; address reads "bs viewcontent" | [open](https://opportunities.rbi.org.in/Scripts/bs_viewcontent.aspx?Id=3944) | Reserve Bank of India | - | PY 2021 | 2026-12-23 | REPORTED-T3 | - |
| 0164 | Grade B (Direct Recruit) - DEPR and DSIM | DEPR 2026 | [open](https://rbi.org.in/Scripts/Result_Grade_B_DEPR_2026.aspx) | Reserve Bank of India | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0165 | Grade B (Direct Recruit) - General | 2022 result | [open](https://rbi.org.in/Scripts/Result_Rec_Officer_GRD_B_General_2022.aspx) | Reserve Bank of India | - | PY 2022 | 2026-12-23 | REPORTED-T3 | - |
| 0166 | Grade B (Direct Recruit) - DEPR and DSIM | DSIM 2026 | [open](https://www.rbi.org.in/Scripts/Result_RecOfficer_GR_B_2026_DSIM.aspx) | Reserve Bank of India | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0167 | Grade B (Direct Recruit) - General | Advt 1A/2020-21 appendix | [open](https://rbidocs.rbi.org.in/rdocs/content/pdfs/ADVT28012021APP_2.pdf) | Reserve Bank of India | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0168 | Grade B (Direct Recruit) - General | Advt 2A/2021-22 | [open](https://rbidocs.rbi.org.in/rdocs/Content/PDFs/ADVTGRBDRDEPRDSIM2022D061270C271048D78D61F523DBA1AD6A.PDF) | Reserve Bank of India | - | PY 2022 | 2026-12-23 | REPORTED-T3 | - |
| 0169 | Grade B (Direct Recruit) - General | Advt 2A/2024-25 | [open](https://rbidocs.rbi.org.in/rdocs/Content/PDFs/ADVTGRBDRGENERALDEPRDSIMPY202414FE01A03453453BAD9BFF7EDD198B90.PDF) | Reserve Bank of India | - | PY 2024 | 2026-12-23 | REPORTED-T3 | - |
| 0170 | Grade B (Direct Recruit) - General | Advt 6A/2017-18 appendix | [open](https://rbidocs.rbi.org.in/rdocs/content/pdfs/APP020718_2.pdf) | Reserve Bank of India | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0171 | RBI Assistant | official PDF | [open](https://rbidocs.rbi.org.in/rdocs/Content/PDFs/DAASSISTANT2025CCB4E54CEB5542D9987FE6D1EA51D143.PDF) | Reserve Bank of India | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0172 | Grade B (Direct Recruit) - General | Advt 3A/2023-24 | [open](https://rbidocs.rbi.org.in/rdocs/Content/PDFs/DADVTGRB09052023FA65E4FB1C2CF473396B4FD7E5F69CDDE.PDF) | Reserve Bank of India | - | PY 2023 | 2026-12-23 | REPORTED-T3 | - |
| 0173 | Grade B (Direct Recruit) - DEPR and DSIM | Appendix III | [open](https://rbidocs.rbi.org.in/rdocs/content/pdfs/DEPR29042026_A3.pdf) | Reserve Bank of India | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0174 | Other RBI routes | notice dated 2026-01-15 | [open](https://rbidocs.rbi.org.in/rdocs/Content/PDFs/OFFICEATTENDANT15012026FBA03C07BCA6419EA4D6B2165D9CAA7C.PDF) | Reserve Bank of India | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0175 | Other RBI routes | notice dated 2026-06-29 | [open](https://rbidocs.rbi.org.in/rdocs/Content/PDFs/RECRUITMENTSITEENGINEERS29062026E8737BD43539466E93A07F7BFFF78729.PDF) | Reserve Bank of India | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0176 | What the latest notifications say: Undertaking | RBI Non-CSG PY 2026 | [open](https://website.rbi.org.in/documents/87730/39016390/Final%20-Non-CSG%20PY%202026%20-%20Detailed%20Advertisement-English.pdf) | Reserve Bank of India | - | - | 2026-12-23 | REPORTED-T3 | - |

### SEBI (94)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0177 | Contract IT post | Grade B General and IT on contract | [open](https://www.sebi.gov.in/sebi_data/careerfiles/may-2017/1495715947315.pdf) | SEBI | 2012 | 2012 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0178 | Deputation | Grade A/B/C on deputation | [open](https://www.sebi.gov.in/sebi_data/careerfiles/may-2017/1495541866321.pdf) | SEBI | 2015 | 2015 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0179 | IT posts 2015 | Information System (Technical), advertisement | [open](https://www.sebi.gov.in/sebi_data/careerfiles/feb-2017/1485947765098.pdf) | SEBI | 2015-03-13 | 2015 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0180 | SC/ST/OBC drive | Special recruitment drive, SC/ST/OBC | [open](https://www.sebi.gov.in/sebi_data/careerfiles/mar-2017/1488785280160.pdf) | SEBI | 2015-08-21 | 2015 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0181 | Contract IT security post | Chief IT Security Officer | [open](https://www.sebi.gov.in/sebi_data/careerfiles/nov-2016/1478090724011.pdf) | SEBI | 2016 | 2016 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0182 | Disability drive | Special recruitment drive, PwD | [open](https://www.sebi.gov.in/sebi_data/careerfiles/mar-2017/1490352324736.pdf) | SEBI | 2016-02-01 | 2016 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0183 | Cutoffs | Test-wise cutoffs, 29 Oct 2017 exam | [open](https://www.sebi.gov.in/sebi_data/careerfiles/dec-2017/1513926158776.pdf) | SEBI | 2017 | Sept 2017 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0184 | Adviser | Adviser, Cyber Security and IT | [open](https://www.sebi.gov.in/sebi_data/careerfiles/nov-2017/1509508611379.pdf) | SEBI | 2017 | 2017 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0185 | Cutoffs | Test-wise cutoffs, 25 Jun 2017 exam | [open](https://www.sebi.gov.in/sebi_data/careerfiles/oct-2017/1509042190271.pdf) | SEBI | 2017 | May 2017 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0186 | Eligibility, posts | Officer Grade A 2017, advertisement | [open](https://www.sebi.gov.in/sebi_data/careerfiles/may-2017/1493897371579.pdf) | SEBI | 2017-05-05 | May 2017 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0187 | IT-only cycle | Officer Grade A IT 2017, advertisement | [open](https://www.sebi.gov.in/sebi_data/careerfiles/oct-2017/1509431133187.pdf) | SEBI | 2017-09-09 | Sept 2017 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0188 | Phase I results | Phase I results table | [open](https://www.sebi.gov.in/sebi_data/careerfiles/dec-2018/1544001445025.pdf) | SEBI | 2018 | 2018 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0189 | Phase I pattern | Phase I online exam pattern | [open](https://www.sebi.gov.in/sebi_data/careerfiles/oct-2018/1539581586356.pdf) | SEBI | 2018 | 2018 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0190 | Eligibility, posts, older syllabus | Officer Grade A 2018, advertisement | [open](https://www.sebi.gov.in/sebi_data/careerfiles/sep-2018/1536926080363.pdf) | SEBI | 2018-09-15 | 2018 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0191 | Phase II results | Phase II results table | [open](https://www.sebi.gov.in/sebi_data/careerfiles/apr-2019/1554375202228.pdf) | SEBI | 2019 | 2018 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0192 | Final minimum marks | Minimum marks | [open](https://www.sebi.gov.in/sebi_data/careerfiles/apr-2019/1554375259728.pdf) | SEBI | 2019 | 2018 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0193 | Selected | Number selected | [open](https://www.sebi.gov.in/sebi_data/careerfiles/apr-2019/1556103836344.pdf) | SEBI | 2019 | 2018 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0194 | Applications | Applications received | [open](https://www.sebi.gov.in/sebi_data/careerfiles/nov-2020/1605765231077.pdf) | SEBI | 2020 | 2020 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0195 | Eligibility, posts | Officer Grade A 2020, advertisement | [open](https://www.sebi.gov.in/sebi_data/careerfiles/mar-2020/1583542370537.pdf) | SEBI | 2020-03-07 | 2020 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0196 | Coding test and syllabus | Fifth corrigendum | [open](https://www.sebi.gov.in/sebi_data/careerfiles/oct-2020/1603191363585.pdf) | SEBI | 2020-10 | 2020 | 2026-12-23 | VERIFIED-OFFICIAL | Changed 147_0 |
| 0197 | Phase I attendance | Appeared in Phase I | [open](https://www.sebi.gov.in/sebi_data/careerfiles/feb-2021/1612351815792.pdf) | SEBI | 2021 | 2020 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0198 | Phase I qualified | Qualified and cutoff | [open](https://www.sebi.gov.in/sebi_data/careerfiles/feb-2021/1612352456145.pdf) | SEBI | 2021 | 2020 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0199 | Phase II attendance | Appeared in Phase II | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jul-2021/1626255474849.pdf) | SEBI | 2021 | 2020 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0200 | Phase II cutoffs | Results of Phase II | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jul-2021/1626255591142.pdf) | SEBI | 2021 | 2020 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0201 | Final minimum marks | Minimum marks | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jul-2021/1626255698390.pdf) | SEBI | 2021 | 2020 | 2026-12-23 | VERIFIED-OFFICIAL | Legal ST later revised |
| 0202 | Selected by category | Number selected | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jul-2021/1627453104606.pdf) | SEBI | 2021 | 2020 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0203 | Applications | Applications received, IT | [open](https://www.sebi.gov.in/sebi_data/careerfiles/aug-2022/1661150627002.pdf) | SEBI | 2022 | July 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0204 | Applications | Applications received | [open](https://www.sebi.gov.in/sebi_data/careerfiles/feb-2022/1643967354308.pdf) | SEBI | 2022 | Jan 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0205 | Final minimum marks | Minimum marks | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jul-2022/1657536412709.pdf) | SEBI | 2022 | Jan 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0206 | Selected by category | Number selected | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jul-2022/1657536473720.pdf) | SEBI | 2022 | Jan 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0207 | Phase II attendance | Appeared in Phase II | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jul-2022/1657536520177.pdf) | SEBI | 2022 | Jan 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0208 | Phase II cutoffs | Results of Phase II | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jul-2022/1657536669869.pdf) | SEBI | 2022 | Jan 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0209 | Internship | SEBI ITD Internship Program 2022 | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jun-2022/1655902946919.pdf) | SEBI | 2022 | 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0210 | Phase I attendance | Appeared in Phase I | [open](https://www.sebi.gov.in/sebi_data/careerfiles/mar-2022/1646300703417.pdf) | SEBI | 2022 | Jan 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0211 | Phase I qualified | Qualified for Phase II | [open](https://www.sebi.gov.in/sebi_data/careerfiles/mar-2022/1646301094526.pdf) | SEBI | 2022 | Jan 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0212 | Phase I attendance | Appeared in Phase I, IT | [open](https://www.sebi.gov.in/sebi_data/careerfiles/nov-2022/1667967400343.pdf) | SEBI | 2022 | July 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0213 | Phase I qualified | Qualified for Phase II, IT | [open](https://www.sebi.gov.in/sebi_data/careerfiles/nov-2022/1667967436946.pdf) | SEBI | 2022 | July 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0214 | Paper 2 attendance | Appeared in Paper II, IT | [open](https://www.sebi.gov.in/sebi_data/careerfiles/nov-2022/1667967647619.pdf) | SEBI | 2022 | July 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0215 | Phase II cutoffs | Results of Phase II, IT | [open](https://www.sebi.gov.in/sebi_data/careerfiles/nov-2022/1667967678250.pdf) | SEBI | 2022 | July 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0216 | Final minimum marks | Minimum marks, IT | [open](https://www.sebi.gov.in/sebi_data/careerfiles/nov-2022/1667967709231.pdf) | SEBI | 2022 | July 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0217 | Selected by category | Number selected, IT | [open](https://www.sebi.gov.in/sebi_data/careerfiles/nov-2022/1667967746635.pdf) | SEBI | 2022 | July 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0218 | Final-year rule, central OBC list | Frequently asked questions 2022 | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jan-2022/1641553188173.pdf) | SEBI | 2022-01 | Jan 2022 | 2026-12-23 | VERIFIED-OFFICIAL | Final-year rule later relaxed |
| 0219 | YPP posts, stipend | Young Professional Program 2022 | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jan-2022/1641271908319.pdf) | SEBI | 2022-01-04 | 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0220 | Eligibility, posts, older syllabus | Officer Grade A 2022, advertisement | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jan-2022/1641377325976.pdf) | SEBI | 2022-01-05 | Jan 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0221 | IT-only cycle | Officer Grade A IT 2022, advertisement | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jul-2022/1657761158710.pdf) | SEBI | 2022-07-14 | July 2022 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0222 | Phase I attendance | Appeared in Phase I, Legal | [open](https://www.sebi.gov.in/sebi_data/careerfiles/aug-2023/1692589574827.pdf) | SEBI | 2023 | 2023 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0223 | Phase I qualified | Qualified for Phase II, Legal | [open](https://www.sebi.gov.in/sebi_data/careerfiles/aug-2023/1692589609915.pdf) | SEBI | 2023 | 2023 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0224 | Applications | Applications received, Legal | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jul-2023/1689330131886.pdf) | SEBI | 2023 | 2023 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0225 | Phase II attendance | Appeared in Phase II, Legal | [open](https://www.sebi.gov.in/sebi_data/careerfiles/nov-2023/1700655473457.pdf) | SEBI | 2023 | 2023 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0226 | Legal-only cycle | Officer Grade A Legal 2023, advertisement | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jun-2023/1687350526589.pdf) | SEBI | 2023-06-22 | 2023 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0227 | Coding platform | Important information, IT Paper 2 | [open](https://www.sebi.gov.in/sebi_data/careerfiles/aug-2024/1723544560734.pdf) | SEBI | 2024 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0228 | Coding test format | Handout, IT Paper 2 | [open](https://www.sebi.gov.in/sebi_data/careerfiles/aug-2024/1723631121989.pdf) | SEBI | 2024 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0229 | Final minimum marks | Minimum marks, Legal | [open](https://www.sebi.gov.in/sebi_data/careerfiles/feb-2024/1706783629492.pdf) | SEBI | 2024 | 2023 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0230 | Phase II cutoffs | Results of Phase II, Legal | [open](https://www.sebi.gov.in/sebi_data/careerfiles/feb-2024/1707306006321.pdf) | SEBI | 2024 | 2023 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0231 | SEBI probation rule; SEBI leave, promotion | Employees' Service Regulations 2001 | [open](https://www.sebi.gov.in/sebi_data/attachdocs/may-2024/1715591993799.pdf) | SEBI | 2024 copy | - | 2026-12-23 | VERIFIED-OFFICIAL | later amendment not read |
| 0232 | NCFE, not SEBI | NCFE IT consultant | [open](https://www.sebi.gov.in/sebi_data/careerfiles/mar-2024/1710406464756.pdf) | SEBI | 2024-03 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0233 | Advance notice | Advance intimation 2024 | [open](https://www.sebi.gov.in/sebi_data/careerfiles/mar-2024/1710423659252.pdf) | SEBI | 2024-03-14 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0234 | Postponement | Postponement notice | [open](https://www.sebi.gov.in/sebi_data/careerfiles/apr-2024/1712751213056.pdf) | SEBI | 2024-04-10 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0235 | NCFE, not SEBI | NCFE IT executives | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jun-2024/1718257050048.pdf) | SEBI | 2024-06 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0236 | Eligibility, posts, pattern, pay | Officer Grade A 2024, advertisement | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jun-2024/1718044637098.pdf) | SEBI | 2024-06-11 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0237 | Applications | Number of applications received | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jul-2024/1721638172720.pdf) | SEBI | 2024-07 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0238 | Phase I attendance | Candidates appeared in Phase I | [open](https://www.sebi.gov.in/sebi_data/careerfiles/aug-2024/1723117706260.pdf) | SEBI | 2024-08 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0239 | Phase I qualified | Candidates qualified for Phase II | [open](https://www.sebi.gov.in/sebi_data/careerfiles/aug-2024/1723117780624.pdf) | SEBI | 2024-08 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | See 379_0 |
| 0240 | YPP posts, stipend | Young Professional Program 2024 | [open](https://www.sebi.gov.in/sebi_data/careerfiles/aug-2024/1723181260838.pdf) | SEBI | 2024-08-09 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0241 | Phase II attendance | Candidates appeared in Phase II | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jan-2025/1736140385045.pdf) | SEBI | 2025-01 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | Electrical and OL rows look swapped |
| 0242 | Phase II shortlist cutoffs | Results of Phase II | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jan-2025/1736140447315.pdf) | SEBI | 2025-01 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0243 | Selected by category | Number of candidates selected | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jan-2025/1736140470683.pdf) | SEBI | 2025-01 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0244 | Final minimum marks | Minimum marks of last selected candidate | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jan-2025/1736140485965.pdf) | SEBI | 2025-01 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0245 | Marks ranges (aggregated) | Marks of interviewed IT candidates | [open](https://www.sebi.gov.in/sebi_data/careerfiles/mar-2025/1741859124559.pdf) | SEBI | 2025-03 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0246 | NCFE, not SEBI | NCFE project consultant | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jul-2025/1753088470056.pdf) | SEBI | 2025-07 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0247 | SEBI certificate form | OBC form - title not captured; address reads "1761782573486" | [open](https://www.sebi.gov.in/sebi_data/careerfiles/oct-2025/1761782573486.pdf) | SEBI | 2025-10 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0248 | Advance notice, final-year wording | Advance intimation 2025 | [open](https://www.sebi.gov.in/sebi_data/careerfiles/oct-2025/1759913819165.pdf) | SEBI | 2025-10-08 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | See 392_0 |
| 0249 | SEBI probation, posting; SEBI OBC rules, fee; SEBI gross, allowances; IT and all-stream eligibility, posts, pattern, syllabus, pay; Topic map; Pace, rules, difficulty; Syllabus wording | Grade A advertisement 2025 | [open](https://www.sebi.gov.in/sebi_data/careerfiles/oct-2025/1761782417659.pdf) | SEBI | 2025-10-30 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | includes employer NPS |
| 0250 | Revised vacancies | Addendum on vacancies | [open](https://www.sebi.gov.in/sebi_data/careerfiles/nov-2025/1763119870437.pdf) | SEBI | 2025-11-14 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | Supersedes 392_0 counts for General and Research |
| 0251 | Applications | Number of applications received | [open](https://www.sebi.gov.in/sebi_data/careerfiles/dec-2025/1765515579711.pdf) | SEBI | 2025-12 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0252 | Phase I question counts, options, equating; Topic map; Syllabus wording | Phase I information handout | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jan-2026/1767434070033.pdf) | SEBI | 2026-01-03 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0253 | Phase I attendance | Candidates appeared in Phase I | [open](https://www.sebi.gov.in/sebi_data/careerfiles/feb-2026/1770030707096.pdf) | SEBI | 2026-02 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0254 | Phase I qualified and cutoffs | Candidates qualified and cutoffs | [open](https://www.sebi.gov.in/sebi_data/careerfiles/feb-2026/1770030874343.pdf) | SEBI | 2026-02 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0255 | YPP eligibility, terms | Young Professional Program 2026 | [open](https://www.sebi.gov.in/sebi_data/careerfiles/feb-2026/1770718296473.pdf) | SEBI | 2026-02-08 | 2026 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0256 | Phase II question counts, sample questions; Topic map | Phase II information handout | [open](https://www.sebi.gov.in/sebi_data/careerfiles/feb-2026/1770879184074.pdf) | SEBI | 2026-02-12 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | Coaching pages still describe a coding test |
| 0257 | YPP IT shortlist | YPP candidates shortlisted for engagement | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jun-2026/1781600885662.pdf) | SEBI | 2026-06 | 2026 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0258 | Phase II attendance and interview list | Stream-wise appeared and merit-listed | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jul-2026/1783686190556.pdf) | SEBI | 2026-07 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0259 | Phase II cutoffs | Cutoff points, Phase II | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jul-2026/1783940254981.pdf) | SEBI | 2026-07 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0260 | Selected by category | Number of candidates selected | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jul-2026/1783940293086.pdf) | SEBI | 2026-07 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | Apparent mismatch with 392_0 resolved by footnotes |
| 0261 | Final minimum marks | Minimum marks of last selected candidate | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jul-2026/1783686257568.pdf) | SEBI | 2026-07-10 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0262 | Marks ranges (aggregated) | Marks of selected candidates | [open](https://www.sebi.gov.in/sebi_data/careerfiles/jul-2026/1783939906384.pdf) | SEBI | 2026-07-13 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0263 | SEBI technology projects | Annual Report 2025-26, chapter 9 | [open](https://www.sebi.gov.in/reports-and-statistics/publications/aug-2026/Chapter%2009.pdf) | SEBI | 2026-08 | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0264 | SEBI staffing, promotions, policy changes; Staff by location, promotions | Annual Report 2025-26 | [open](https://www.sebi.gov.in/reports-and-statistics/publications/aug-2026/SEBI%20ANNUAL%20REPORT%202025_26.pdf) | SEBI | 2026-08 | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0265 | Actual pay by stage (aggregated); Actual September 2026 pay (aggregated) | Pay and Allowances, September 2026 | [open](https://www.sebi.gov.in/sebi_data/commondocs/oct-2026/Pay%20Allowances%20Sept%202026.pdf) | SEBI | 2026-10 | - | 2026-12-23 | VERIFIED-OFFICIAL | Excludes house allowance and deductions; not comparable to 392_0 gross |
| 0266 | Applicant and cutoff notices | Miscellaneous list | [open](https://www.sebi.gov.in/sebiweb/about/AboutAction.do?doMiscellaneous=yes) | SEBI | live page | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0267 | Result dates | Results list | [open](https://www.sebi.gov.in/sebiweb/about/AboutAction.do?doResults=yes) | SEBI | live page | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0268 | Regularity, no 2026 notice | Vacancies list | [open](https://www.sebi.gov.in/sebiweb/about/AboutAction.do?doVacancies=yes) | SEBI | live page | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0269 | SEBI job profile, career path; Career path, job profile, old CTC | Opportunities at SEBI | [open](https://www.sebi.gov.in/department/human-resources-department-37/opportunity.html) | SEBI | - | - | 2026-12-23 | VERIFIED-OFFICIAL | page partly outdated |
| 0270 | SEBI scales; Pay scales by grade | Pay Scales in SEBI | [open](https://www.sebi.gov.in/pay-scales.html) | SEBI | - | - | 2026-12-23 | VERIFIED-OFFICIAL | - |

### NABARD (24)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0271 | Grade B 2021 | Grade B 2021 advertisement | [open](https://www.nabard.org/auth/writereaddata/CareerNotices/1607212011Grade%20B-2021%20Advt.pdf) | NABARD | 2021-07 | 2021 | 2026-12-23 | REPORTED-T3 | - |
| 0272 | NABARD transfers | Placement cum transfer policy 2023 | [open](https://www.nabard.org/auth/writereaddata/File/annual-placement-cum-transfer-policy-2023.pdf) | NABARD | 2023-02-14 | - | 2026-12-23 | REPORTED-T3 | J70 (IDs as in jobs_careers.md) |
| 0273 | Topic map; IT syllabus | 2024 IT syllabus | [open](https://www.nabard.org/auth/writereaddata/CareerNotices/0908241332computer-information-technology.pdf) | NABARD | 2024 | 2024 | 2026-12-23 | REPORTED-T3 | may be incomplete |
| 0274 | Grade A 2024 | Final Advertisement Grade A 2024 | [open](https://www.nabard.org/auth/writereaddata/CareerNotices/2707240233final-advertisement-grade-a-rdbs-rajbhasha-2024.pdf) | NABARD | 2024-07 | 2024 | 2026-12-23 | REPORTED-T3 | IT OBC 5 or 1 |
| 0275 | Grade A 2025; NABARD Grade A 2025 advertisement | Final Advertisement Grade A 2025 | [open](https://www.nabard.org/auth/writereaddata/CareerNotices/0711254502Final%20Advertisement%20Grade%20A%20%28RDBS,%20Legal,%20P&SS%29%202025%20%281%29.pdf) | NABARD | 2025-11 | 2025 | 2026-12-23 | REPORTED-T3 | versions not compared |
| 0276 | NABARD 2025; Grade A 2025 | later version | [open](https://www.nabard.org/auth/writereaddata/CareerNotices/1811251949Final%20Advertisement%20Grade%20A%20%28RDBS,%20Legal,%20P&SS%29%202025.pdf) | NABARD | 2025-11 | 2025 | 2026-12-23 | REPORTED-T3 | versions not compared |
| 0277 | Development Assistant 2026 | Final Advertisement DA, DA(H) 2026 | [open](https://www.nabard.org/auth/writereaddata/CareerNotices/1701263549Final%20Advertisement%20DA,DA%28H%29%20-%202026.pdf) | NABARD | 2026-01-17 | 2026 | 2026-12-23 | REPORTED-T3 | split, prelims time |
| 0278 | NABARD certificate and list rules; Topic map; NABARD Grade A 2026 advertisement | Grade A 2026 advertisement | [open](https://www.nabard.org/auth/writereaddata/CareerNotices/2144954755Final%20Advertisement%20Grade%20A%20-%202026.pdf) | NABARD | 2026-12 | 2026 | 2026-12-23 | REPORTED-T3 | 2026 text partly seen |
| 0279 | Effective 01.05.2025; staff protection | NABARD Institutional Development Department | [open](https://www.nabard.org/about-departments.aspx?id=5&cid=475) | NABARD | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0280 | NABARD Grade A, Assistant Manager (Advt No. 06/Grade A/2026-27) | 2022 prelims cut-off PDF | [open](https://www.nabard.org/auth/writereaddata/careernotices/0103235032am-rdbs-&-rajbhasha-2022-preliminary-examination-cut-offs.pdf) | NABARD | - | 2022 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0281 | NABARD Grade A: history and cut-offs | NABARD 2022 mains | [open](https://www.nabard.org/auth/writereaddata/careernotices/0103235232am-rdbs-&-rajbahsha-2022-mains-examination-cutoffs.pdf) | NABARD | - | 2022 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0282 | NABARD Grade A: history and cut-offs | 2023 advt | [open](https://www.nabard.org/auth/writereaddata/CareerNotices/0109230611advertisement-grade-a-rdbs-2023-english.pdf) | NABARD | - | 2023 | 2026-12-23 | REPORTED-T3 | - |
| 0283 | NABARD Grade A: history and cut-offs | NABARD 2024 prelims | [open](https://www.nabard.org/auth/writereaddata/CareerNotices/1104253106PRELIMS%20CUT-OFF%20-%20GRADE%20A%202024%20RECRUITMENT.pdf) | NABARD | - | 2024 | 2026-12-23 | REPORTED-T3 | - |
| 0284 | NABARD Grade A: history and cut-offs | NABARD 2024 mains | [open](https://www.nabard.org/auth/writereaddata/CareerNotices/1104253129MAINS%20CUT-OFF%20-%20GRADE%20A%202024%20RECRUITMENT.pdf) | NABARD | - | 2024 | 2026-12-23 | REPORTED-T3 | - |
| 0285 | NABARD specialists on contract | DCAS/FSDD notice | [open](https://www.nabard.org/auth/writereaddata/CareerNotices/1408252544Final%20Advtertisement%20-%20DCAS-%20FSDD%20Specialists%20on%20contract.pdf) | NABARD | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0286 | NABARD Grade A: history and cut-offs | 2022 advt | [open](https://www.nabard.org/auth/writereaddata/CareerNotices/1707221318final-advertisement-grade-a-rdbs-rajbhasha-2022.pdf) | NABARD | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0287 | Open for applications on or after 2026-12-23? | NABARD FSDD | [open](https://www.nabard.org/auth/writereaddata/CareerNotices/1759673432Advertisement-%20FSDD.pdf) | NABARD | - | FSDD 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0288 | NABARD specialists on contract | December 2025 notice | [open](https://www.nabard.org/auth/writereaddata/CareerNotices/1812253622Final%20Advtertisement%20-%20RMD_RMSMED_DOR_DDMABI_DIT%20and%20DEAR.pdf) | NABARD | - | Dec 2025 | 2026-12-23 | REPORTED-T3 | - |
| 0289 | NABARD Grade A: history and cut-offs | NABARD 2023 mains | [open](https://www.nabard.org/auth/writereaddata/CareerNotices/1904244137mains-cut-off-grade-a-2023.pdf) | NABARD | - | 2023 | 2026-12-23 | REPORTED-T3 | - |
| 0290 | NABARD Grade B, Manager | NABARD cut-off PDF | [open](https://www.nabard.org/auth/writereaddata/CareerNotices/1905221229manager-rdbs-2021-mains-cut-off.pdf) | NABARD | - | 2021 | 2026-12-23 | REPORTED-T3 | - |
| 0291 | NABARD Development Assistant (Group B, clerical-type) | mains PDF | [open](https://www.nabard.org/auth/writereaddata/CareerNotices/208269494Development%20Assistant%20%E2%80%93%202026%20%E2%80%93%20Mains%20Examination%20Cut-off.pdf) | NABARD | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0292 | NABARD Grade A: history and cut-offs | mains cut-off PDF | [open](https://www.nabard.org/auth/writereaddata/careernotices/2502214715main%20cut%20off%20points.pdf) | NABARD | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0293 | NABARD Development Assistant (Group B, clerical-type) | prelims PDF | [open](https://www.nabard.org/auth/writereaddata/CareerNotices/323026600Development%20Assistant%20%E2%80%93%202026%20%E2%80%93%20Preliminary%20Examination%20Cut-off.pdf) | NABARD | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0294 | Open for applications on or after 2026-12-23? | NABARD career notices | [open](https://www.nabard.org/careers-notices1.aspx?cid=693&id=26) | NABARD | - | DDMABI 2026-27; CISO and DoS-CSITE 2026-27 | 2026-12-23 | REPORTED-T3 | - |

### SIDBI (13)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0295 | SIDBI 2023 | Advt 4/2023-24 | [open](https://www.sidbi.in/head/uploads/career_document/SIDBI_Officers_GR'A'_General_Stream_2023.pdf) | SIDBI | 2023-11-08 | 2023 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0296 | SIDBI 2024 | Advt 7/2024-25 | [open](https://www.sidbi.in/head/uploads/career_document/SIDBI-DETAILED-WEB-ADVT-08112024.pdf) | SIDBI | 2024-11-08 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0297 | SIDBI 2024 interviews | Notice - title not captured; address reads "NOTIFICATION 27 03 2025" | [open](https://www.sidbi.in/head/uploads/career_document/NOTIFICATION-27-03-2025.pdf) | SIDBI | 2025-03-27 | 2024 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0298 | SIDBI 2025; Same closing-date rule a year earlier | Advt 3/2025-26 | [open](https://www.sidbi.in/head/uploads/career_document/SIDBI_DETAILED_WEB_ADVT_2025.pdf) | SIDBI | 2025-07-14 | 2025; 2025-26 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0299 | 2025 extension | Corrigendum 1 | [open](https://www.sidbi.in/head/uploads/career_document/CORRIGENDUM_NOTIFICATION_08_08_2025.pdf) | SIDBI | 2025-08-08 | 2025 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0300 | SIDBI duties, probation, career track; SIDBI 2026: all fields; SIDBI OBC rules, fee; Topic map; Syllabus wording | Advt 8, Grade A and B | [open](https://www.sidbi.in/head/uploads/career_document/SIDBI_DETAILED_WEB_ADVT_ENGLISH_211126_21_11_2026.pdf) | SIDBI | 2026-11-21 | 2026-27; 2026 | 2026-12-23 | VERIFIED-OFFICIAL | careers list shows a longer window |
| 0301 | SIDBI: regularity and history | SIDBI 2025 listing | [open](https://www.sidbi.in/en/careers/careerdetails/recruitment_of_officers_in_grade_a_and_grade_b_general_and_specialist_stream_14_07_2025) | SIDBI | - | 2025 | 2026-12-23 | REPORTED-T3 | Opening not recorded in the notes; kept at the lower label |
| 0302 | SIDBI Grade A, Assistant Manager (Advt No. 8/Grade 'A' and 'B'/2026-27) | SIDBI 2026-27 listing | [open](https://www.sidbi.in/en/careers/careerdetails/sidbi-invites-applications-for-recruitment-of-officers-in-grade-a-and-grade-b-general-and-specialist-stream-2026-27) | SIDBI | - | - | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0303 | SIDBI contractual specialists | 02/2026-27 | [open](https://www.sidbi.in/head/uploads/career_document/WEBAD-09-07-2026.pdf) | SIDBI | - | 02/2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0304 | SIDBI contractual specialists | Advt 06/2026-27 | [open](https://www.sidbi.in/head/uploads/career_document/WEBAD_ACO_And_AC-24-09-2026.pdf) | SIDBI | - | 06/2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0305 | SIDBI contractual specialists | 05/2026-27 | [open](https://www.sidbi.in/head/uploads/career_document/WEBAD_Dy_CTO_19_08_2026.pdf) | SIDBI | - | 05/2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0306 | SIDBI contractual specialists | 04/2026-27 | [open](https://www.sidbi.in/head/uploads/career_document/WEBAD_MIRA-05-08-2026.pdf) | SIDBI | - | 04/2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | - |
| 0307 | SIDBI contractual specialists | 01/2026-27 | [open](https://www.sidbi.in/head/uploads/career_document/WEBAD_Specialist_Officers_09_05_2026.pdf) | SIDBI | - | 01/2026-27 | 2026-12-23 | VERIFIED-OFFICIAL | - |

### Andhra Pradesh Grameena Bank (1)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0308 | Probation length; RRB probation | APGB service regulations 2010 text | [open](https://apgb.bank.in/public/files/rti/SSR%20-%202010.pdf) | Andhra Pradesh Grameena Bank | 2025 copy | - | 2026-12-23 | REPORTED-T3 | 2017 rules not opened |

### Bank of India (1)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0309 | Pay scales, DA and allowances now in force: Cited findings: bank allowances | Bank of India officer regulations | [open](https://bankofindia.bank.in/documents/20121/28761619/BOIOSR-1979-UPDATED_UPTO_9JN-FINAL.pdf) | Bank of India | - | - | 2026-12-23 | REPORTED-T3 | - |

### Bank of Maharashtra (1)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0310 | BoM 500 Generalist Officers, Scale II | BoM 500 Generalist Officers | [open](https://bankofmaharashtra.bank.in/writereaddata/documentlibrary/fab52346-67ac-440d-9e30-d841432bd9bd.pdf) | Bank of Maharashtra | 2026-12-15 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |

### Central Bank of India (1)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0311 | Retirement, medical, leave, housing, loans | title not captured; address reads "HR Facilities to POs and Directly Recruited Officers 26062024" | [open](https://centralbank.bank.in/sites/default/files/2024-08/HR-Facilities-to-POs-and-Directly-Recruited-Officers_26062024.pdf) | Central Bank of India | - | - | 2026-12-23 | REPORTED-T3 | - |

### DICGC (1)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0312 | DICGC staff are RBI employees | DICGC staff are RBI employees | [open](https://oldwebsite.dicgc.org.in/AU_Profile.html) | DICGC | - | - | 2026-12-23 | REPORTED-T3 | - |

### ECGC (3)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0313 | ECGC PO 2022-23 notice exists | ECGC PO 2022-23 notice exists | [open](https://www.ecgc.in/ECGC_PO_recruitment_FY_2022-23%28English%29.pdf) | ECGC | 2022 | 2022-23 | 2026-12-23 | REPORTED-T3 | - |
| 0314 | ECGC PO 2023-24 notice exists | ECGC PO 2023-24 notice exists | [open](https://www.ecgc.in/ECGC%20PO%20Recruitment%20FY%202023-24%20%28English%29.pdf) | ECGC | 2023 | 2023-24 | 2026-12-23 | REPORTED-T3 | - |
| 0315 | ECGC PO 2025-26 advertisement | ECGC PO 2025-26 advertisement | [open](https://main.ecgc.in/english/wp-content/themes/pcwebecgc/images/pcECGPagePDF/careerwithecgc/Detailed%20Advertisement%20for%20Recruitment%20of%20Probationary%20officers%20FY%202025-26.pdf) | ECGC | 2025-11 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |

### EXIM Bank (4)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0316 | EXIM 2024-25 drive exists | EXIM 2024-25 drive exists | [open](https://www.eximbankindia.in/themes/custom/exim/pdf/careers/Recruitment-of-Management-Trainees-MTs-Advertisement-2024-25.pdf) | EXIM Bank | 2024 | 2024-25 | 2026-12-23 | REPORTED-T3 | - |
| 0317 | EXIM 2025-26 advertisement | EXIM 2025-26 advertisement | [open](https://www.eximbankindia.in/themes/custom/exim/pdf/careers/Direct-Recruitment-Drive-Advertisement-2025-26-%28MT-DM-CM%29.pdf) | EXIM Bank | 2025 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0318 | EXIM MT/Manager advertisement | EXIM MT/Manager advertisement | [open](https://www.eximbankindia.in/sites/default/files/2026-11/MT%20%20M%20Recruitment%20Advertisement%2012-11-2026.pdf) | EXIM Bank | 2026-11-12 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0319 | EXIM Banking Operations, 60 posts pooled | EXIM Banking Operations | [open](https://www.eximbankindia.in/sites/default/files/2026-11/Addendum%20-%20Final_0.pdf) | EXIM Bank | 2026-11-20 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |

### GIC Re (1)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0320 | GIC Re 2023: 85 posts | GIC Re 2023 | [open](https://www.gicre.in/images/2023/RECRUITMENT_OF_SCALE_I_OFFICERS-2023_DETAILED_ADVERTISEMENT.pdf) | GIC Re | 2023-12 | 2023-24 | 2026-12-23 | REPORTED-T3 | - |

### Gujarat Gramin Bank (3)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0321 | Transfer norms; Gujarat Gramin Bank transfers | DFS transfer policy letter; bank transfer policy 2025 | [open](https://www.ggb.bank.in/webdata/RTI/2026/Transfer%20policy.pdf) | Gujarat Gramin Bank | 2025 | - | 2026-12-23 | REPORTED-T3 | - |
| 0322 | Gazette number; shareholding, branches | Gujarat Gramin Bank pages | [open](https://www.ggb.bank.in/ggb-rti-act-2.php) | Gujarat Gramin Bank | - | - | 2026-12-23 | REPORTED-T3 | Branch and district counts |
| 0323 | Gazette number; shareholding, branches | Gujarat Gramin Bank pages | [open](https://www.ggb.bank.in/recru.php) | Gujarat Gramin Bank | - | - | 2026-12-23 | REPORTED-T3 | Branch and district counts |

### IBBI (1)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0324 | IBBI 2017 Grade A notice | IBBI 2017 Grade A notice | [open](https://ibbi.gov.in/Recruitment_Notice_Grade_A-Final2.pdf) | IBBI | 2017 | 2017 | 2026-12-23 | REPORTED-T3 | - |

### IDBI Bank (5)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0325 | IDBI JAM 2023-24 notice | IDBI JAM 2023-24 notice | [open](https://www.idbi.bank.in/pdf/careers/Detailed_-Advertisement.pdf) | IDBI Bank | 2023-24 | 2023-24 | 2026-12-23 | REPORTED-T3 | - |
| 0326 | IDBI JAM 2025-26: age, probation | IDBI JAM 2025-26 | [open](https://www.idbi.bank.in/pdf/careers/Detailed-advertisement-JAM-2025-26.pdf) | IDBI Bank | 2025-05 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0327 | IDBI Specialist Officers 2026-27 | IDBI Specialist Officers 2026-27 | [open](https://www.idbi.bank.in/pdf/careers/Detailed-Advt-of-Spl-officer-2026-27.pdf) | IDBI Bank | 2026 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0328 | IDBI JAM Grade O 2026-27 | IDBI JAM Grade O 2026-27 | [open](https://www.idbi.bank.in/pdf/careers/Advertisement-Grade-O-2-year-exp-March072026.pdf) | IDBI Bank | 2026-03-06 | 2026-27 | 2026-12-23 | REPORTED-T3 | experience rule unclear |
| 0329 | IDBI Grade O CTC | IDBI Grade O CTC | [open](https://www.idbi.bank.in/pdf/pay-scales.pdf) | IDBI Bank | - | 2025-26 | 2026-12-23 | REPORTED-T3 | - |

### IFSCA (5)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0330 | IFSCA 2021 notice exists | IFSCA 2021 notice exists | [open](https://www.IFSCA.gov.in/Document/Career/ifsca-vacancy-notification-2021-2-24122021095456.pdf) | IFSCA | 2021-12-24 | 2021-22 | 2026-12-23 | REPORTED-T3 | - |
| 0331 | IFSCA 2023: General stream | IFSCA 2023 | [open](https://www.ifsca.gov.in/Document/Career/ifsca-advertisement-10022023-final13022023104201.pdf) | IFSCA | 2023-02-10 | 2023 | 2026-12-23 | REPORTED-T3 | - |
| 0332 | IFSCA 2024 notice exists | IFSCA 2024 notice exists | [open](https://www.IFSCA.gov.in/Document/Career/vacancy-notification-for-recruitment-of-assistant-manager-officer-grade-a-in-ifsca-202428032024113404.pdf) | IFSCA | 2024-03-28 | 2024 | 2026-12-23 | REPORTED-T3 | - |
| 0333 | IFSCA 2025 notification | IFSCA 2025 notification | [open](https://www.ifsca.gov.in/CommonDirect/ViewFile?id=21626bde60601ef44a0ed02201c1f945&fileName=IFSCA_RECRUITMENT_EXERCISE___RECRUITMENT_OF_OFFICER_GRADE_A__ASSISTANT_MANAGER___2025_20250910_1027.pdf) | IFSCA | 2025-09-10 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0334 | IFSCA corrigendum, General stream | IFSCA corrigendum | [open](https://www.ifsca.gov.in/CommonDirect/ViewFile?id=21626bde60601ef44a0ed02201cacbc1&fileName=IFSCA_Grade_A_CORRIGENDUM_01_2025_20250912_0622.pdf) | IFSCA | 2025-09-12 | 2025-26 | 2026-12-23 | REPORTED-T3 | T3 sites say 60% rule was removed |

### Indian Bank (3)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0335 | Branch duties | Job roles and duties, March 2018 | [open](https://indianbank.bank.in/documents/d/guest/rti-job-role-as-on-march-2018-final) | Indian Bank | 2018-03 | - | 2026-12-23 | REPORTED-T3 | dated |
| 0336 | Rural service, one bank | Promotion policy 2021-22 | [open](https://indianbank.in/wp-content/uploads/2019/04/Annexure-A-Promotion-Policy-2021-22-Scale-I-to-II-II-to-III-III-to-IV.pdf) | Indian Bank | 2021 | - | 2026-12-23 | REPORTED-T3 | dated |
| 0337 | Bank IT duties | Specialist Officers 2026 notice | [open](https://indianbank.bank.in/documents/20117/34414/Advertisment-for-Recruitment-of-Specialist-Officers-2026-27_080420262026_05_01_18_16_572026_08_04_10_55_32.pdf/b01675c1-82a3-c2d5-8ba9-9cff6a01653d) | Indian Bank | 2026-04 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |

### IRDAI (3)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0338 | IRDAI Feb 2018 notice for various posts exists | IRDAI Feb 2018 notice for various posts exists | [open](https://irdai.gov.in/documents/37343/366120/Recruitment+Notification+for+various+posts+in+IRDAI,+Feb+2018.pdf/d132e483-008c-c174-ae06-a26adcbf5dc9?version=2.2&t=1665482568235&download=true) | IRDAI | 2018-02 | 2018 | 2026-12-23 | REPORTED-T3 | posts not read |
| 0339 | IRDAI 2023: IT 4, IT qualification | IRDAI 2023 | [open](https://irdai.gov.in/documents/37343/366120/Notification+for+Assistant+Manager+Recruitment+2023+-+11+Apr+2023.pdf/2e59c762-44f3-6329-bc76-90a5f5d40456?version=2.1&t=1681191167981) | IRDAI | 2023-04-11 | 2023 | 2026-12-23 | REPORTED-T3 | - |
| 0340 | IRDAI 2024 notification | IRDAI 2024 notification | [open](https://irdai.gov.in/documents/37343/366120/%E0%A4%85%E0%A4%A7%E0%A4%BF%E0%A4%B8%E0%A5%82%E0%A4%9A%E0%A4%A8%E0%A4%BE+-+%E0%A4%B8%E0%A4%B9%E0%A4%BE%E0%A4%AF%E0%A4%95+%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%AC%E0%A4%82%E0%A4%A7%E0%A4%95+%E0%A4%AD%E0%A4%B0%E0%A5%8D%E0%A4%A4%E0%A5%80+2024+_+Notification+-+Assistant+Manager+Recruitment+2024.pdf/406da4a0-f2d7-16c8-228a-4870e280a44c?version=2.2&t=1724302079930&download=true) | IRDAI | 2024-08-21 | 2024 | 2026-12-23 | REPORTED-T3 | - |

### LIC (4)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0341 | LIC AAO Generalist 2023 notice exists | LIC AAO Generalist 2023 notice exists | [open](https://licindia.in/documents/d/guest/english-notification-for-aao-gen-2023) | LIC | 2023 | 2023 | 2026-12-23 | REPORTED-T3 | - |
| 0342 | LIC AAO Generalist 2025 | LIC AAO Generalist 2025 | [open](https://licindia.in/documents/d/guest/aao-generalist-notification-2025-final) | LIC | 2025-08 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0343 | LIC AAO Specialist 2025: no IT stream | LIC AAO Specialist 2025 | [open](https://licindia.in/documents/d/guest/aao-specialist-notification-2025-final) | LIC | 2025-08 | 2025-26 | 2026-12-23 | REPORTED-T3 | one T3 site claims IT 100 |
| 0344 | LIC 2025 AAO round page; no newer round seen in search | LIC 2025 AAO round page; no newer round seen in search | [open](https://licindia.in/recruitment-of-aao-generalists/-specialists/-assistant-engineers-2025) | LIC | 2025-26 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |

### Meghalaya Rural Bank (1)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0345 | RRB parity with sponsor banks | title not captured; address reads "OFFICERS PAY AND ALLOWANCE" | [open](https://mail.meghalayaruralbank.bank.in/assets/documents/OFFICERS_PAY_AND_ALLOWANCE.pdf) | Meghalaya Rural Bank | - | - | 2026-12-23 | REPORTED-T3 | - |

### NaBFID (1)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0346 | NaBFID 2025 Senior Analyst advertisement | NaBFID 2025 Senior Analyst advertisement | [open](https://nabfid.org/uploads/files/careers/DetailedAdvtSeniorAnalyst-FullTerm-Mar2025.pdf) | NaBFID | 2025-03 | 2025 | 2026-12-23 | REPORTED-T3 | - |

### NHB (3)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0347 | NHB 2024, includes Assistant Manager | NHB 2024 - title not captured; address reads "Adv.English version" | [open](https://www.nhb.org.in/wp-content/uploads/2024/06/Adv.English-version.pdf) | NHB | 2024-06 | 2024-25 | 2026-12-23 | REPORTED-T3 | table unreadable |
| 0348 | NHB lateral posts 2026-27/01 | NHB lateral posts 2026-27/01 | [open](https://www.nhb.org.in/wp-content/uploads/2026/09/Advertisement-26-27-01-1.pdf) | NHB | 2026-09 | 2026-27 | 2026-12-23 | REPORTED-T3 | 6 v 7 posts |
| 0349 | NHB GM-IT and AGM-HR on deputation | NHB GM-IT and AGM-HR on deputation | [open](https://www.nhb.org.in/wp-content/uploads/2026/12/Advertisement-on-deputation.docx.pdf) | NHB | 2026-12 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |

### NIACL (5)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0350 | NIACL 2018 specialist handout exists | NIACL 2018 specialist handout exists | [open](https://www.newindia.co.in/assets/docs/recruitment/RECRUITMENT%20OF%20ADMINISTRATIVE%20OFFICERS%202018/ENGLISH%20SPECIALISTS%20Corrected%20Phase%20II.pmd.pdf) | NIACL | 2018 | 2018 | 2026-12-23 | REPORTED-T3 | - |
| 0351 | NIACL 2024: 170 posts (title) | NIACL 2024 | [open](https://www.newindia.co.in/assets/docs/recruitment/RECRUITMENT%20OF%20ADMINISTRATIVE%20OFFICERS%202024/RECRUITMENT%20OF%20170%20ADMINISTRATIVE%20OFFICERS%20%28GENERALISTS%20&%20SPECIALISTS%29%20%28SCALE-I%29%202024.pdf) | NIACL | 2024 | 2024-25 | 2026-12-23 | REPORTED-T3 | - |
| 0352 | NIACL 2025 advertisement | NIACL 2025 advertisement | [open](https://www.newindia.co.in/assets/docs/recruitment/RECRUITMENT%20OF%20ADMINISTRATIVE%20OFFICERS%202025/RECRUITMENT%20OF%20_5_50%20ADMINISTRATIVE%20OFFICERS%20%28GENERALISTS%20&%20SPECIALISTS%29%20%28SCALE-I%29%20202_5.pdf) | NIACL | 2025-08-07 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0353 | NIACL Phase II handout, IT topics | NIACL Phase II handout | [open](https://www.newindia.co.in/assets/docs/recruitment/RECRUITMENT%20OF%20ADMINISTRATIVE%20OFFICERS%202025/NIACL%20%28Administrative%20Officers%29%20Phase%20II%20IH%20Eng%202025.pdf) | NIACL | 2025-10 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0354 | NIACL 2025 Phase II IT cutoffs | NIACL 2025 Phase II IT cutoffs | [open](https://www.newindia.co.in/assets/docs/results/NIACL2025phase2.html) | NIACL | 2025-26 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |

### NICL (3)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0355 | NICL IT cutoffs, 2023-24 round | NICL IT cutoffs | [open](https://nationalinsurance.nic.co.in/sites/default/files/2025-01/Notice%20-%20Cut%20Off%20Marks%20for%20Phase%20I,%20II%20&%20Hindi%20Officers%20Examination.pdf) | NICL | 2025-01 | 2023-24 | 2026-12-23 | REPORTED-T3 | extract jumbled |
| 0356 | NICL 2024-25: 266 posts, IT 20, qualification, pay | NICL 2024-25 | [open](https://nationalinsurance.nic.co.in/sites/default/files/2025-06/NICL%20AO%20Recruitment%20Advertisment%202024-25%20%28Final%29.pdf) | NICL | 2025-06-10 | 2024-25 | 2026-12-23 | REPORTED-T3 | - |
| 0357 | NICL careers page, 2026-27 stages | NICL careers page | [open](https://nationalinsurance.nic.co.in/recruitment) | NICL | live | 2026-27 | 2026-12-23 | REPORTED-T3 | - |

### NPCI (1)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0358 | NPCI campus hiring FAQ | NPCI campus hiring FAQ | [open](https://campushiring.npci.org.in/faq) | NPCI | live | 2026 | 2026-12-23 | REPORTED-T3 | T3 sites restrict branch and batch |

### NPS Trust (1)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0359 | NPS Trust Grade A: 12 posts | NPS Trust Grade A | [open](https://npstrust.org.in/sites/default/files/career-vacancies/notification.pdf) | NPS Trust | - | undated | 2026-12-23 | REPORTED-T3 | - |

### PFRDA (4)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0360 | PFRDA 2025 advertisement, IT stream and syllabus | PFRDA 2025 advertisement | [open](https://pfrda.org.in/documents/33652/212847/Final+Advertisement+2025-+Assistant+Manager-PFRDA3137a17e-8a15-46ba-b2cc-6eef0c08981b.pdf) | PFRDA | 2025-06-29 | 2025 | 2026-12-23 | REPORTED-T3 | IT posts: 1 v 2 |
| 0361 | PFRDA 2025 cutoffs | PFRDA 2025 cutoffs | [open](https://pfrda.org.in/documents/33652/218293/Notice+Cut-offs+Final.pdf) | PFRDA | 2025-12-31 | 2025 | 2026-12-23 | REPORTED-T3 | - |
| 0362 | PFRDA 2026 advertisement: streams, pay | PFRDA 2026 advertisement | [open](https://pfrda.org.in/documents/33652/212847/Recruitment+of+Officer+Grade+A+%28Assistant+Manager%29-2026.pdf) | PFRDA | 2026-09-03 | 2026 | 2026-12-23 | REPORTED-T3 | some T3 sites wrongly add an IT stream |
| 0363 | Retirement, medical, leave, housing, loans | title not captured; address reads "unified pension scheme" | [open](https://pfrda.org.in/web/pfrda/schemes/national-pension-system/unified-pension-scheme) | PFRDA | - | - | 2026-12-23 | REPORTED-T3 | - |

### Punjab National Bank (1)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0364 | PNB 350 Specialist Officers | PNB 350 Specialist Officers | [open](https://pnb.bank.in/downloadprocess.aspx?fid=4d5ycyU68FzFIxPTjIiEBg%3D%3D) | Punjab National Bank | 2025-03-01 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |

### Sainik Sahakari Bank (1)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0365 | CRNSSBL is Col RD Nikam Sainik Sahakari Bank; 43 clerical posts | CRNSSBL is Col RD Nikam Sainik Sahakari Bank; 43 clerical posts | [open](https://www.sainik.bank.in/bank_career_resumes/Junior_Officer__Recruitment_instructions_in_English.pdf) | Sainik Sahakari Bank | 2026-12 | 2026 | 2026-12-23 | REPORTED-T3 | - |

### Tamil Nadu Grama Bank (1)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0366 | RRB branch duties | Staff job card | [open](https://tngb.bank.in/public/PDF/rti/roles-and-responsibility.pdf) | Tamil Nadu Grama Bank | - | - | 2026-12-23 | REPORTED-T3 | another State |

### UCO Bank (2)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0367 | UCO JMGS-I specialists 2026 | UCO JMGS-I specialists 2026 | [open](https://www.uco.bank.in/documents/d/guest/advertisement-generalist-specialist-13-01-2026) | UCO Bank | 2026-01-13 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0368 | UCO AI/ML and cyber managers | UCO AI/ML and cyber managers | [open](https://uco.bank.in/documents/20120/1530093/Recruitment+Advertisement+Specialist+IT+AI+ML+and+Cyber+Security.pdf/e1dd13e1-13de-33df-68f6-b23e5718a6b3?t=1787982612460) | UCO Bank | 2026-08 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |

## B. Government bodies, courts and official portals

### All India Radio (1)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0369 | Pay revision | All India Radio news | [open](https://www.newsonair.gov.in/government-approves-wage-and-pension-revision-for-psgic-nabard-and-rbi-employees/) | All India Radio | 2026-01-23 | - | 2026-12-23 | REPORTED-T3 | - |

### Department of Financial Services (2)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0370 | Rural service for promotion | Government guideline 2011 | [open](https://financialservices.gov.in/beta/sites/default/files/41112011-IR.pdf) | Department of Financial Services | 2011 | - | 2026-12-23 | REPORTED-T3 | current force not confirmed |
| 0371 | Transfer norms; RRB transfer norms | DFS transfer policy letter; bank transfer policy 2025 | [open](https://financialservices.gov.in/sites/default/files/order-notices/c-Transfer-Policy-for-RRBs-2025.pdf) | Department of Financial Services | 2025-02-20 | - | 2026-12-23 | REPORTED-T3 | - |

### Department of Personnel and Training (2)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0372 | OBC-NCL and the creamy-layer test | DoPT letter, 01.04.2005 | [open](https://documents.doptcirculars.nic.in/D2/D02adm/36033_4_97_01April2005.htm) | Department of Personnel and Training | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0373 | OBC-NCL and the creamy-layer test | DoPT OM reference page | [open](https://doptcirculars.nic.in/OM/ViewOMNew.aspx?id=471) | Department of Personnel and Training | - | - | 2026-12-23 | REPORTED-T3 | - |

### Government of Gujarat (4)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0374 | Certificate: format, issuing office in Gujarat, validity | Gujarat admissions portal | [open](https://gujacpc.admissions.nic.in/certificate-format/) | Government of Gujarat | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0375 | Certificate: format, issuing office in Gujarat, validity | title not captured; address reads "certificate" | [open](https://jamnagar.nic.in/service/certificate/) | Government of Gujarat | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0376 | Certificate: format, issuing office in Gujarat, validity | Kachchh forms | [open](https://kachchh.nic.in/forms/page/2/) | Government of Gujarat | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0377 | Document verification, later verification and rejection | Gujarat tribal department | [open](https://tribal.gujarat.gov.in/act/showpage.aspx?contentid=1365) | Government of Gujarat | - | - | 2026-12-23 | REPORTED-T3 | - |

### India government services portal (1)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0378 | Central List versus Gujarat's state (SEBC) list | India government services portal - title not captured; address reads "gujarat collectorate district anand candidates from socially and educationally backward classes apply for non " | [open](https://services.india.gov.in/service/detail/gujarat-collectorate-district-anand--candidates-from-socially-and-educationally-backward-classes-apply-for-non-creamy-layer-certificate) | India government services portal | - | - | 2026-12-23 | REPORTED-T3 | - |

### Ministry of Education (1)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0379 | OBC-NCL and the creamy-layer test | Education Ministry copy | [open](https://www.education.gov.in/sites/upload_files/mhrd/files/obc_income.pdf) | Ministry of Education | - | - | 2026-12-23 | REPORTED-T3 | - |

### Ministry of Social Justice and Empowerment (1)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0380 | Central List versus Gujarat's state (SEBC) list | Social Justice Ministry table | [open](https://socialjustice.gov.in/common/76674) | Ministry of Social Justice and Empowerment | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |

### National Commission for Backward Classes (8)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0381 | Central List versus Gujarat's state (SEBC) list: How to check the Central List entry | Central List state view | [open](https://www.ncbc.nic.in/User_Panel/CentralListStateView.aspx) | National Commission for Backward Classes | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0382 | Central List versus Gujarat's state (SEBC) list: How to check the Central List entry | gazette notification list | [open](https://www.ncbc.nic.in/User_Panel/GazetteNotificationList.aspx) | National Commission for Backward Classes | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0383 | Central List versus Gujarat's state (SEBC) list | NCBC Gujarat list | [open](https://ncbc.nic.in/Writereaddata/cl/gujarat.pdf) | National Commission for Backward Classes | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0384 | Reservation percentage, general standard, relaxations | DoPT list of OBC orders | [open](https://ncbc.nic.in/Writereaddata/DOPT_OM637989276765878777.pdf) | National Commission for Backward Classes | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0385 | OBC-NCL and the creamy-layer test | DoPT OM of 08.06.2018 on NCBC | [open](https://ncbc.nic.in/Writereaddata/DoPTOM08.06.2018.pdf) | National Commission for Backward Classes | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0386 | Central List versus Gujarat's state (SEBC) list | NCBC copy of the gazette, not opened | [open](https://ncbc.nic.in/Writereaddata/ncbc637683408852009276.pdf) | National Commission for Backward Classes | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0387 | OBC-NCL and the creamy-layer test | NCBC copy | [open](https://www.ncbc.nic.in/Writereaddata/OM8Lakha.pdf) | National Commission for Backward Classes | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0388 | OBC-NCL and the creamy-layer test | NCBC supplementary report 2015 | [open](https://ncbc.nic.in/Writereaddata/Supplementary%20Creamy%20Layer%20Report%20241115%20final%20at%20430PM635896738466381231.pdf) | National Commission for Backward Classes | - | - | 2026-12-23 | REPORTED-T3 | - |

### Press Information Bureau (3)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0389 | 26 RRBs amalgamated, 28 remain | PIB release 2120016 | [open](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2120016) | Press Information Bureau | 2025-04 | - | 2026-12-23 | REPORTED-T3 | - |
| 0390 | OBC-NCL and the creamy-layer test | title not captured; address reads "PrintRelease" | [open](https://www.pib.gov.in/newsite/PrintRelease.aspx?relid=170348) | Press Information Bureau | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0391 | OBC-NCL and the creamy-layer test | title not captured; address reads "PressReleasePage" | [open](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1796870) | Press Information Bureau | - | - | 2026-12-23 | REPORTED-T3 | - |

### Supreme Court of India (2)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0392 | Reservation percentage, general standard, relaxations | Supreme Court, 09.09.2025, 2025 INSC 1084 | [open](https://api.sci.gov.in/supremecourt/2019/28496/28496_2019_2_1505_64173_Judgement_09-Sep-2025.pdf) | Supreme Court of India | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0393 | Document verification, later verification and rejection | judgment - title not captured; address reads "33349 2023 13 1503 61774 Judgement 15 May 2025" | [open](https://api.sci.gov.in/supremecourt/2023/33349/33349_2023_13_1503_61774_Judgement_15-May-2025.pdf) | Supreme Court of India | - | - | 2026-12-23 | REPORTED-T3 | - |

## C. Coaching, news, research and personal sources

### BankersAdda (32)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0394 | SIDBI 2022 cycles | title not captured; address reads "sidbi grade a 2022 notification" | [open](https://www.bankersadda.com/sidbi-grade-a-2022-notification/) | BankersAdda | 2022 | 2022 | 2026-12-23 | REPORTED-T3 | - |
| 0395 | IOB 127 posts, MMGS-II/III | IOB 127 posts | [open](https://www.bankersadda.com/indian-overseas-bank-so-recruitment-2025/) | BankersAdda | 2025-09 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0396 | IBPS PO bonds, probation | Service bond page | [open](https://www.bankersadda.com/ibps-po-2026-service-bond/) | BankersAdda | 2026 | 2026-27 | 2026-12-23 | REPORTED-T3 | amount called "expected" |
| 0397 | IBPS own posts: dates, age, CTC | IBPS own posts | [open](https://www.bankersadda.com/ibps-recruitment-2026-notification-out-for-server-administrator-assistant-programming-assistant/) | BankersAdda | 2026 | 2026-27 | 2026-12-23 | REPORTED-T3 | Assistant qualification differs between sites |
| 0398 | RBI posting, training | Posting guide | [open](https://www.bankersadda.com/rbi-grade-b-officer-posting-2026/) | BankersAdda | 2026 | 2026 | 2026-12-23 | REPORTED-T3 | coaching site |
| 0399 | Central Bank 2026: 275 posts, IT 82 | Central Bank 2026 | [open](https://www.bankersadda.com/central-bank-of-india-so-recruitment-2026/) | BankersAdda | 2026-02 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0400 | EXIM fee | EXIM fee - title not captured; address reads "exim bank management trainee recruitment 2026" | [open](https://www.bankersadda.com/exim-bank-management-trainee-recruitment-2026/) | BankersAdda | 2026-11 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0401 | XVI mains, all posts | IBPS SO Mains Cut Off 2026 | [open](https://www.bankersadda.com/ibps-so-mains-cut-off-2026-out/) | BankersAdda | 2026-12 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0402 | RBI Grade A terms | Notification article | [open](https://www.bankersadda.com/rbi-grade-a-notification-2026-out/) | BankersAdda | 2026-12 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0403 | OICL 200 Generalist + 396 Specialist | OICL 200 Generalist + 396 Specialist | [open](https://www.bankersadda.com/oicl-ao-recruitment-2026/) | BankersAdda | 2026-12-23 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0404 | SBI Probationary Officer (PO): Applicants | title not captured; address reads "6 lakh 57 thousand candidates applied for sbi po 2025" | [open](https://www.bankersadda.com/6-lakh-57-thousand-candidates-applied-for-sbi-po-2025/) | BankersAdda | - | 2025-26 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0405 | SBI Probationary Officer (PO): Applicants | title not captured; address reads "how many candidates have applied for sbi po 2024 25" | [open](https://www.bankersadda.com/how-many-candidates-have-applied-for-sbi-po-2024-25/) | BankersAdda | - | 2024-25; 2023-24 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0406 | PO history: vacancies, applicants, dates, cut-offs: Overall cut-offs | BankersAdda 2026 Main | [open](https://www.bankersadda.com/ibps-po-mains-cut-off-2026/) | BankersAdda | - | XVI | 2026-12-23 | REPORTED-T3 | - |
| 0407 | Topic map | 2021 mains | [open](https://www.bankersadda.com/ibps-rrb-clerk-mains-exam-analysis-2021-complete-review-analysis-good-attempts-for-office-assistant-mains-exams/) | BankersAdda | - | 2021 | 2026-12-23 | REPORTED-T3 | - |
| 0408 | Officer Scale II (Manager): General Banking Officer and Specialists, including IT: Cutoffs | title not captured; address reads "ibps rrb gbo cut off 2025 out" | [open](https://www.bankersadda.com/ibps-rrb-gbo-cut-off-2025-out/) | BankersAdda | - | XIV | 2026-12-23 | REPORTED-T3 | - |
| 0409 | Officer Scale I (Assistant Manager): Syllabus | title not captured; address reads "ibps rrb po exam analysis 2021 1 august shift 1" | [open](https://www.bankersadda.com/ibps-rrb-po-exam-analysis-2021-1-august-shift-1/) | BankersAdda | - | X | 2026-12-23 | RECONSTRUCTED | - |
| 0410 | Officer Scale I (Assistant Manager): Syllabus | title not captured; address reads "ibps rrb po exam analysis 2023 shift 1 5 august" | [open](https://www.bankersadda.com/ibps-rrb-po-exam-analysis-2023-shift-1-5-august/) | BankersAdda | - | XII | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0411 | Officer Scale I (Assistant Manager): Dates by cycle, Scale I | title not captured; address reads "ibps rrb po prelims result 2026 out" | [open](https://www.bankersadda.com/ibps-rrb-po-prelims-result-2026-out/) | BankersAdda | - | XV | 2026-12-23 | REPORTED-T3 | - |
| 0412 | 2025 final | IBPS SO Cut Off | [open](https://www.bankersadda.com/ibps-so-cut-off/) | BankersAdda | - | 2025 | 2026-12-23 | REPORTED-T3 | differs from S25 (IDs as in ibps_so.md) |
| 0413 | M23 topics | IBPS SO Mains Exam Analysis 2023 | [open](https://www.bankersadda.com/ibps-so-mains-exam-analysis-2023/) | BankersAdda | - | 2022 | 2026-12-23 | RECONSTRUCTED | - |
| 0414 | NABARD Development Assistant (Group B, clerical-type) | title not captured; address reads "nabard recruitment development assistant faqs apply online" | [open](https://www.bankersadda.com/nabard-recruitment-development-assistant-faqs-apply-online) | BankersAdda | - | 2022; 2019 | 2026-12-23 | REPORTED-T3 | - |
| 0415 | Grade B (Direct Recruit) - General | title not captured; address reads "over 1 lakh applications received for rbi grade b 2025" | [open](https://www.bankersadda.com/over-1-lakh-applications-received-for-rbi-grade-b-2025/) | BankersAdda | - | PY 2025 | 2026-12-23 | REPORTED-T3 | - |
| 0416 | P26 recalled questions | PK Questions Asked in IBPS SO Prelims 2026 | [open](https://www.bankersadda.com/professional-knowledge-questions-asked-in-ibps-so-prelims-exam-2026/) | BankersAdda | - | 2026 | 2026-12-23 | RECONSTRUCTED | - |
| 0417 | Topic map | Bankersadda prelims | [open](https://www.bankersadda.com/rbi-assistant-prelims-exam-analysis-2026-11-april-2nd-shift/) | BankersAdda | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0418 | The December 2026 officers recruitment: Grade A (Direct Recruit) - General, CSG cadre | Bankersadda eligibility | [open](https://www.bankersadda.com/rbi-grade-a-eligibility-criteria-2026/) | BankersAdda | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0419 | Grade B (Direct Recruit) - General | title not captured; address reads "rbi grade b 2026 exam for 60 posts and 62k applicants check selection possibility" | [open](https://www.bankersadda.com/rbi-grade-b-2026-exam-for-60-posts-and-62k-applicants-check-selection-possibility/) | BankersAdda | - | PY 2026 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0420 | Topic map | Bankersadda Phase II | [open](https://www.bankersadda.com/rbi-grade-b-phase-2-exam-analysis-2026/) | BankersAdda | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0421 | Other RBI routes | title not captured; address reads "rbi lateral recruitment 2026" | [open](https://www.bankersadda.com/rbi-lateral-recruitment-2026/) | BankersAdda | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0422 | SBI Circle Based Officer (CBO) | title not captured; address reads "sbi cbo cut off" | [open](https://www.bankersadda.com/sbi-cbo-cut-off) | BankersAdda | - | 2021-22/19; 2022-23/22 | 2026-12-23 | REPORTED-T3 | - |
| 0423 | SBI Probationary Officer (PO): Paper analysis | title not captured; address reads "sbi po mains exam analysis 2025 13 september" | [open](https://www.bankersadda.com/sbi-po-mains-exam-analysis-2025-13-september/) | BankersAdda | - | - | 2026-12-23 | RECONSTRUCTED | - |
| 0424 | SBI Probationary Officer (PO): Paper analysis | title not captured; address reads "sbi po prelims exam analysis 2025 shift 1 8 march" | [open](https://www.bankersadda.com/sbi-po-prelims-exam-analysis-2025-shift-1-8-march/) | BankersAdda | - | - | 2026-12-23 | RECONSTRUCTED | - |
| 0425 | Other RBI routes | title not captured; address reads "₹35 40 lpa in a bank job" | [open](https://www.bankersadda.com/%E2%82%B935-40-lpa-in-a-bank-job/) | BankersAdda | - | - | 2026-12-23 | REPORTED-T3 | - |

### CareerPower (27)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0426 | IFSCA 2026 not yet notified | IFSCA 2026 not yet notified | [open](https://www.careerpower.in/ifsca-grade-a.html) | CareerPower | 2026 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0427 | NIACL past vacancies, 75 posts withdrawn | NIACL past vacancies | [open](https://www.careerpower.in/niacl.html) | CareerPower | 2026 | 2023-25 | 2026-12-23 | REPORTED-T3 | 550 v 475 |
| 0428 | PFRDA final IT cutoffs | PFRDA final IT cutoffs | [open](https://www.careerpower.in/pfrda-grade-a-cut-off.html) | CareerPower | 2026 | 2025 | 2026-12-23 | REPORTED-T3 | - |
| 0429 | BoM 500 posts, last date 31 Dec 2026 | BoM 500 posts | [open](https://www.careerpower.in/blog/bank-of-maharashtra-recruitment-2026-27) | CareerPower | 2026-12 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0430 | EXIM deadline extended to 20 Dec 2026 | EXIM deadline extended to 20 Dec 2026 | [open](https://www.careerpower.in/blog/exim-bank-recruitment-2026) | CareerPower | 2026-12 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0431 | RBI Grade A posting | Notification article | [open](https://www.careerpower.in/blog/rbi-grade-a-recruitment-2026) | CareerPower | 2026-12 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0432 | XVI mains sectionals and date | IBPS SO Mains Cut Off 2026 | [open](https://www.careerpower.in/ibps-so-cut-off.html) | CareerPower | 2026-12 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0433 | Topic map | title not captured; address reads "ibps clerk mains exam analysis 2025" | [open](https://www.careerpower.in/blog/ibps-clerk-mains-exam-analysis-2025) | CareerPower | - | 2025 | 2026-12-23 | REPORTED-T3 | - |
| 0434 | PO syllabus and topic pattern: topics, 2026 cycle (memory-based, coaching sites) | CareerPower 2025 | [open](https://www.careerpower.in/blog/ibps-po-mains-exam-analysis-2025) | CareerPower | - | - | 2026-12-23 | RECONSTRUCTED | - |
| 0435 | Topic map; Pace, rules, difficulty | CareerPower prelims | [open](https://www.careerpower.in/blog/ibps-po-today-1st-shift-exam-analysis-23-august-2026) | CareerPower | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0436 | Topic map; Pace, rules, difficulty | title not captured; address reads "ibps rrb clerk prelims exam analysis 6 december 2026 shift 1" | [open](https://www.careerpower.in/blog/ibps-rrb-clerk-prelims-exam-analysis-6-december-2026-shift-1) | CareerPower | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0437 | Officer Scale I (Assistant Manager): Syllabus | title not captured; address reads "ibps rrb po mains exam analysis 2026" | [open](https://www.careerpower.in/blog/ibps-rrb-po-mains-exam-analysis-2026) | CareerPower | - | - | 2026-12-23 | RECONSTRUCTED | Holds one side of a recorded conflict |
| 0438 | Officer Scale I (Assistant Manager): Syllabus | title not captured; address reads "ibps rrb po prelims exam analysis 21 november 2026 shift 1" | [open](https://www.careerpower.in/blog/ibps-rrb-po-prelims-exam-analysis-21-november-2026-shift-1) | CareerPower | - | - | 2026-12-23 | RECONSTRUCTED | - |
| 0439 | Topic map | CareerPower prelims | [open](https://www.careerpower.in/blog/ibps-rrb-po-prelims-exam-analysis-22-november-2026-shift-1) | CareerPower | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0440 | Topic map | title not captured; address reads "ibps so prelims exam analysis 2026" | [open](https://www.careerpower.in/blog/ibps-so-prelims-exam-analysis-2026) | CareerPower | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0441 | SBI Probationary Officer (PO): Paper analysis | title not captured; address reads "sbi po mains exam analysis 12 september 2026" | [open](https://www.careerpower.in/blog/sbi-po-mains-exam-analysis-12-september-2026) | CareerPower | - | - | 2026-12-23 | RECONSTRUCTED | - |
| 0442 | SBI Probationary Officer (PO): Paper analysis | careerpower, 16 March | [open](https://www.careerpower.in/blog/sbi-po-prelims-exam-analysis-16-march-2025-shift-1) | CareerPower | - | - | 2026-12-23 | RECONSTRUCTED | - |
| 0443 | SBI Probationary Officer (PO): Paper analysis | careerpower, 8 March | [open](https://www.careerpower.in/blog/sbi-po-prelims-exam-analysis-8-march-2025-shift-1) | CareerPower | - | - | 2026-12-23 | RECONSTRUCTED | - |
| 0444 | CSA history: vacancies, applicants, dates, cut-offs: Gujarat cut-offs | 45.25 / 45.25 of 100 | [open](https://www.careerpower.in/ibps-clerk-cut-off.html) | CareerPower | - | XI; XII; XIII; XIV; XV | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0445 | PO history: vacancies, applicants, dates, cut-offs: Overall cut-offs | title not captured; address reads "ibps po cut off" | [open](https://www.careerpower.in/ibps-po-cut-off.html) | CareerPower | - | XV | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0446 | Office Assistant (Multipurpose), Group "B": Cutoffs, Gujarat | title not captured; address reads "ibps rrb clerk cut off" | [open](https://www.careerpower.in/ibps-rrb-clerk-cut-off.html) | CareerPower | - | XIV; XIII; XII; XI; X | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0447 | Officer Scale I (Assistant Manager): Cutoffs: Gujarat, Officer Scale I | 46.70 / 44.62 of 100 | [open](https://www.careerpower.in/ibps-rrb-cut-off.html) | CareerPower | - | XV; XIII; XIV | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0448 | NABARD Grade A, Assistant Manager (Advt No. 06/Grade A/2026-27) | title not captured; address reads "nabard apply online" | [open](https://www.careerpower.in/nabard-apply-online.html) | CareerPower | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0449 | NABARD Development Assistant (Group B, clerical-type) | title not captured; address reads "nabard development assistant" | [open](https://www.careerpower.in/nabard-development-assistant.html) | CareerPower | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0450 | NABARD Grade A, Assistant Manager (Advt No. 06/Grade A/2026-27) | title not captured; address reads "nabard grade a" | [open](https://www.careerpower.in/nabard-grade-a.html) | CareerPower | - | 2026 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0451 | RBI Assistant | CareerPower syllabus | [open](https://www.careerpower.in/rbi-assistant-syllabus-exam-pattern.html) | CareerPower | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0452 | RBI Assistant | title not captured; address reads "rbi assistant" | [open](https://www.careerpower.in/rbi-assistant.html) | CareerPower | - | PY 2025 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |

### Oliveboard (26)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0453 | ECGC fee, category split, dates | ECGC fee - title not captured; address reads "ecgc po notification" | [open](https://www.oliveboard.in/ecgc-po-notification/) | Oliveboard | 2026 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0454 | IBBI Grade A eligibility | IBBI Grade A eligibility | [open](https://www.oliveboard.in/ibbi-grade-a-eligibility-criteria/) | Oliveboard | 2026 | undated | 2026-12-23 | REPORTED-T3 | one site claims an IT stream |
| 0455 | IRDAI IT stream qualification | IRDAI IT stream qualification | [open](https://www.oliveboard.in/irdai-grade-a-eligibility/) | Oliveboard | 2026 | 2024 | 2026-12-23 | REPORTED-T3 | - |
| 0456 | SIDBI cut-offs | title not captured; address reads "sidbi grade a cut off" | [open](https://www.oliveboard.in/sidbi-grade-a-cut-off/) | Oliveboard | not seen | 2024, 2025 | 2026-12-23 | REPORTED-T3 | 2025 publication disputed |
| 0457 | PO syllabus and topic pattern: topics, 2026 cycle (memory-based, coaching sites) | Oliveboard Main | [open](https://www.oliveboard.in/blog/ibps-po-exam-analysis-all-shifts/) | Oliveboard | - | - | 2026-12-23 | RECONSTRUCTED | - |
| 0458 | Topic map | title not captured; address reads "ibps po mains exam analysis 2025" | [open](https://www.oliveboard.in/blog/ibps-po-mains-exam-analysis-2025/) | Oliveboard | - | 2025 | 2026-12-23 | REPORTED-T3 | - |
| 0459 | P26 recalled questions; Topic map | IBPS SO Prelims Exam Analysis 2026 | [open](https://www.oliveboard.in/blog/ibps-so-exam-analysis/) | Oliveboard | - | 2026 | 2026-12-23 | RECONSTRUCTED | Labelled RECONSTRUCTED and REPORTED-T3 in different notes |
| 0460 | IT Officer cut-offs XI to XV | IBPS SO IT Officer Cut Off | [open](https://www.oliveboard.in/blog/ibps-so-it-officer-cut-off/) | Oliveboard | - | 2021-2025 | 2026-12-23 | REPORTED-T3 | - |
| 0461 | PK percentage weights | IT Officer Syllabus and Exam Pattern | [open](https://www.oliveboard.in/blog/ibps-so-it-officer-syllabus-and-exam-pattern/) | Oliveboard | - | 2026 | 2026-12-23 | REPORTED-T3 | calls the syllabus official; none was found |
| 0462 | NABARD Grade A: history and cut-offs | Oliveboard IT | [open](https://www.oliveboard.in/blog/nabard-grade-a-it-notification/) | Oliveboard | - | 2022; 2024; 2021 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0463 | Topic map | title not captured; address reads "nabard grade a shift 1 analysis" | [open](https://www.oliveboard.in/blog/nabard-grade-a-shift-1-analysis/) | Oliveboard | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0464 | Topic map | Oliveboard mains | [open](https://www.oliveboard.in/blog/rbi-assistant-exam-analysis/) | Oliveboard | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0465 | The December 2026 officers recruitment: Grade A (Direct Recruit) - General, CSG cadre | Oliveboard pattern | [open](https://www.oliveboard.in/blog/rbi-grade-a-exam-pattern/) | Oliveboard | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0466 | Topic map | title not captured; address reads "rbi grade a syllabus" | [open](https://www.oliveboard.in/blog/rbi-grade-a-syllabus/) | Oliveboard | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0467 | Grade B (Direct Recruit) - General | title not captured; address reads "rbi grade b exam analysis" | [open](https://www.oliveboard.in/blog/rbi-grade-b-exam-analysis/) | Oliveboard | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0468 | Progression at joining, 5, 10 and 15 years | title not captured; address reads "rbi grade b promotion" | [open](https://www.oliveboard.in/blog/rbi-grade-b-promotion/) | Oliveboard | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0469 | Grade B (Direct Recruit) - General | title not captured; address reads "rbi grade b total applicants" | [open](https://www.oliveboard.in/blog/rbi-grade-b-total-applicants/) | Oliveboard | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0470 | Other RBI routes | title not captured; address reads "rbi je syllabus" | [open](https://www.oliveboard.in/blog/rbi-je-syllabus/) | Oliveboard | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0471 | PO history: vacancies, applicants, dates, cut-offs: Overall cut-offs | title not captured; address reads "ibps po cut off" | [open](https://www.oliveboard.in/ibps-po-cut-off/) | Oliveboard | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0472 | Officer Scale I (Assistant Manager): Cutoffs: Gujarat, Officer Scale I | 44.50 of 80, UR | [open](https://www.oliveboard.in/ibps-rrb-po-cut-off/) | Oliveboard | - | XV; XIV | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0473 | NABARD Grade A: history and cut-offs | title not captured; address reads "nabard grade a previous year cut off" | [open](https://www.oliveboard.in/nabard-grade-a-previous-year-cut-off/) | Oliveboard | - | 2021; 2022; 2023; 2024 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0474 | RBI Assistant | 94.25 / 91.25 of 100 | [open](https://www.oliveboard.in/rbi-assistant-cut-off/) | Oliveboard | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0475 | Grade B (Direct Recruit) - DEPR and DSIM | title not captured; address reads "rbi grade b cut off" | [open](https://www.oliveboard.in/rbi-grade-b-cut-off/) | Oliveboard | - | PY 2026 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0476 | SBI Junior Associate (Customer Support & Sales) — "SBI Clerk": Cutoffs — , incomplete | title not captured; address reads "sbi clerk cut off" | [open](https://www.oliveboard.in/sbi-clerk-cut-off/) | Oliveboard | - | 2023 | 2026-12-23 | REPORTED-T3 | - |
| 0477 | SBI Probationary Officer (PO): Cutoffs | title not captured; address reads "sbi po cut off" | [open](https://www.oliveboard.in/sbi-po-cut-off/) | Oliveboard | - | 2022-23 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0478 | SBI Probationary Officer (PO): Paper analysis | title not captured; address reads "sbi po exam analysis" | [open](https://www.oliveboard.in/sbi-po-exam-analysis/) | Oliveboard | - | - | 2026-12-23 | RECONSTRUCTED | - |

### Testbook (21)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0479 | AIC MT 2025: IT qualification, pattern | AIC MT 2025 | [open](https://testbook.com/aic-management-trainee) | Testbook | 2025 | 2024-25 | 2026-12-23 | REPORTED-T3 | IT section marks differ by site |
| 0480 | OICL previous round, 300 posts | OICL previous round | [open](https://testbook.com/oicl-ao) | Testbook | 2025-26 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0481 | IIFCL 2026: 37 posts | IIFCL 2026 | [open](https://testbook.com/iifcl-assistant-manager) | Testbook | 2026 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0482 | UIIC eligibility 2026 | UIIC eligibility 2026 | [open](https://testbook.com/uiic-ao/eligibility-criteria) | Testbook | 2026 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0483 | UIIC 225 posts, dates | UIIC 225 posts | [open](https://testbook.com/news/uiic-ao-2026-notification-out/) | Testbook | 2026-09 | 2026-27 | 2026-12-23 | REPORTED-T3 | close 28 Sep v 1 Oct |
| 0484 | NICL 2026-27 dates, posts | NICL 2026-27 dates | [open](https://testbook.com/news/nicl-ao-notification-2026-out/) | Testbook | 2026-10 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0485 | OICL 2026-27 summary; prior-cycle age range | OICL 2026-27 summary; prior-cycle age range | [open](https://testbook.com/news/oicl-ao-notification-2026-27-out/) | Testbook | 2026-12-23 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0486 | CSA history: vacancies, applicants, dates, cut-offs: Gujarat cut-offs | title not captured; address reads "cut off" | [open](https://testbook.com/ibps-clerk/cut-off) | Testbook | - | XII; XIII; XV | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0487 | CSA history: vacancies, applicants, dates, cut-offs: Dates by cycle | Testbook papers | [open](https://testbook.com/ibps-clerk/previous-year-papers) | Testbook | - | XI; XII; XIII; XIV | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0488 | PO history: vacancies, applicants, dates, cut-offs: Dates by cycle | title not captured; address reads "results" | [open](https://testbook.com/ibps-po/results) | Testbook | - | XIII | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0489 | Office Assistant (Multipurpose), Group "B": Cutoffs, Gujarat | title not captured; address reads "cut off" | [open](https://testbook.com/ibps-rrb-clerk/cut-off) | Testbook | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0490 | XIV prelims and XVI mains sectionals | IBPS SO Cut Off | [open](https://testbook.com/ibps-so/cut-off) | Testbook | - | 2024-2026 | 2026-12-23 | REPORTED-T3 | - |
| 0491 | NABARD Development Assistant (Group B, clerical-type) | title not captured; address reads "syllabus exam pattern" | [open](https://testbook.com/nabard-development-assistant/syllabus-exam-pattern) | Testbook | - | 2026 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0492 | CSA syllabus and topic pattern | title not captured; address reads "ibps clerk mains exam analysis 2025" | [open](https://testbook.com/news/ibps-clerk-mains-exam-analysis-2025/) | Testbook | - | - | 2026-12-23 | RECONSTRUCTED | - |
| 0493 | PO syllabus and topic pattern: topics, 2026 cycle (memory-based, coaching sites) | Testbook prelims | [open](https://testbook.com/news/ibps-po-prelims-exam-analysis-2026/) | Testbook | - | - | 2026-12-23 | RECONSTRUCTED | - |
| 0494 | Other RBI routes | title not captured; address reads "new rbi recruitment 2026" | [open](https://testbook.com/news/new-rbi-recruitment-2026/) | Testbook | - | 2026 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0495 | Other RBI routes | title not captured; address reads "rbi je civil electrical recruitment 2026" | [open](https://testbook.com/news/rbi-je-civil-electrical-recruitment-2026/) | Testbook | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0496 | Other RBI routes | title not captured; address reads "rbi lateral recruitment 2025 26 out" | [open](https://testbook.com/news/rbi-lateral-recruitment-2025-26-out/) | Testbook | - | 04/2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0497 | Pace, rules, difficulty | title not captured; address reads "sbi po prelims exam analysis 2026" | [open](https://testbook.com/news/sbi-po-prelims-exam-analysis-2026/) | Testbook | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0498 | SIDBI Grade A, Assistant Manager (Advt No. 8/Grade 'A' and 'B'/2026-27) | title not captured; address reads "sidbi grade a b admit card 2026" | [open](https://testbook.com/news/sidbi-grade-a-b-admit-card-2026/) | Testbook | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0499 | SBI Probationary Officer (PO): Cutoffs | title not captured; address reads "cut off" | [open](https://testbook.com/sbi-po/cut-off) | Testbook | - | 2024-25 | 2026-12-23 | REPORTED-T3 | - |

### Adda247 (19)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0500 | OICL post-wise qualification | OICL post-wise qualification | [open](https://www.adda247.com/exams/insurance/oicl-ao-eligibility-criteria/) | Adda247 | 2025 | 2023-24/2025 | 2026-12-23 | REPORTED-T3 | ECE inclusion varies |
| 0501 | IFSCA stream-wise posts | IFSCA stream-wise posts | [open](https://www.adda247.com/jobs/ifsca-grade-a-notification-2025-out/) | Adda247 | 2025-09 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0502 | IIFCL eligibility, 2 years' experience | IIFCL eligibility | [open](https://www.adda247.com/jobs/iifcl-assistant-manager-eligibility-criteria/) | Adda247 | 2026 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0503 | Central Bank Scale I experience | Central Bank Scale I experience | [open](https://www.adda247.com/jobs/central-bank-of-india-so-recruitment-2026/) | Adda247 | 2026-02 | 2026 | 2026-12-23 | REPORTED-T3 | 1-2 v 2 years |
| 0504 | IFSCA 2025 IT cutoffs | IFSCA 2025 IT cutoffs | [open](https://www.adda247.com/jobs/ifsca-grade-a-cut-off/) | Adda247 | 2026-02 | 2025-26 | 2026-12-23 | REPORTED-T3 | official PDF not read |
| 0505 | OICL 596 posts, dates | OICL 596 posts | [open](https://www.adda247.com/jobs/oicl-ao-recruitment/) | Adda247 | 2026-12-23 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0506 | M25 recalled questions | IT Officer Mains Memory Based 2025 | [open](https://www.adda247.com/jobs/wp-content/uploads/2026/06/23154409/IBPS-SO-IT-Officer-Mains-Memory-Based-2025-Held-on-09-November-2025-1.pdf) | Adda247 | June 2026 (from URL) | 2025 | 2026-12-23 | RECONSTRUCTED | - |
| 0507 | Other RBI routes | title not captured; address reads "rbi je recruitment 2026" | [open](https://www.adda247.com/engineering-jobs/rbi-je-recruitment-2026/) | Adda247 | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0508 | Office Assistant (Multipurpose), Group "B": Dates, applicants, syllabus | title not captured; address reads "ibps rrb prelims clerk exam analysis 2026 shift 1 13 december" | [open](https://www.adda247.com/exams/bank/ibps-rrb-prelims-clerk-exam-analysis-2026-shift-1-13-december/) | Adda247 | - | - | 2026-12-23 | RECONSTRUCTED | - |
| 0509 | NABARD Development Assistant (Group B, clerical-type) | title not captured; address reads "nabard development assistant 2026" | [open](https://www.adda247.com/exams/bank/nabard-development-assistant-2026/) | Adda247 | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0510 | Topic map | title not captured; address reads "nabard grade a exam analysis 2025 shift 1" | [open](https://www.adda247.com/exams/bank/nabard-grade-a-exam-analysis-2025-shift-1/) | Adda247 | - | 2025 | 2026-12-23 | REPORTED-T3 | - |
| 0511 | The December 2026 officers recruitment: Grade A (Direct Recruit) - General, CSG cadre | Adda247 birth dates | [open](https://www.adda247.com/exams/bank/rbi-grade-a-notification-2026-out/) | Adda247 | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0512 | Other RBI routes | title not captured; address reads "rbi lateral recruitment 2026" | [open](https://www.adda247.com/exams/bank/rbi-lateral-recruitment-2026/) | Adda247 | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0513 | SBI Probationary Officer (PO): Paper analysis | title not captured; address reads "sbi po mains exam analysis 2026" | [open](https://www.adda247.com/exams/bank/sbi-po-mains-exam-analysis-2026/) | Adda247 | - | - | 2026-12-23 | RECONSTRUCTED | - |
| 0514 | SBI Probationary Officer (PO): Applicants | 8.29 lakh | [open](https://www.adda247.com/jobs/how-many-candidates-filled-application-form-for-sbi-po-2025/) | Adda247 | - | 2025-26 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0515 | NABARD Development Assistant (Group B, clerical-type) | title not captured; address reads "nabard development assistant cut off" | [open](https://www.adda247.com/jobs/nabard-development-assistant-cut-off/) | Adda247 | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0516 | RBI Assistant | Adda247 cutoff | [open](https://www.adda247.com/jobs/rbi-assistant-cut-off/) | Adda247 | - | PY 2025 | 2026-12-23 | REPORTED-T3 | - |
| 0517 | Topic map | Adda247 pattern | [open](https://www.adda247.com/jobs/rbi-assistant-exam-pattern/) | Adda247 | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0518 | RBI Assistant | Adda247 salary | [open](https://www.adda247.com/jobs/rbi-assistant-salary/) | Adda247 | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |

### EduTap (19)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0519 | IFSCA 2025 fee | IFSCA 2025 fee | [open](https://edutap.in/ifsca-grade-a/registration-details/) | EduTap | 2025-09 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0520 | IFSCA pay | IFSCA pay | [open](https://edutap.in/ifsca-grade-a/) | EduTap | 2026 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0521 | IFSCA 2025 final result | IFSCA 2025 final result | [open](https://edutap.in/ifsca-grade-a/result/) | EduTap | 2026-01 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0522 | IRDAI cycles, 2024 split and dates | IRDAI cycles | [open](https://edutap.in/irdai-grade-a/exam-date/) | EduTap | 2026-11 | 2024 | 2026-12-23 | REPORTED-T3 | one site claims a 40-post 2026 notice |
| 0523 | Vacancy split, fee | title not captured; address reads "notification" | [open](https://edutap.in/nabard-grade-a/notification/) | EduTap | 2026-12 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0524 | Rival gross figure | EduTap salary page | [open](https://edutap.in/nabard-grade-a/salary/) | EduTap | not seen | 2026 | 2026-12-23 | REPORTED-T3 | gross pay |
| 0525 | NABARD Grade A: history and cut-offs | title not captured; address reads "expected vacancy and past trends" | [open](https://edutap.in/nabard-grade-a/notification/expected-vacancy-and-past-trends/) | EduTap | - | 2022; 2023; 2024 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0526 | Topic map | EduTap QRE analysis | [open](https://edutap.in/news/detailed-qre-analysis-of-rbi-grade-b-phase-1-2026-exam/) | EduTap | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0527 | PO history: vacancies, applicants, dates, cut-offs: Overall cut-offs | title not captured; address reads "ibps po mains cut off 2026 out" | [open](https://edutap.in/news/ibps-po-mains-cut-off-2026-out/) | EduTap | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0528 | Grade B (Direct Recruit) - General | title not captured; address reads "rbi 2027 recruitment calendar out for grade a grade b" | [open](https://edutap.in/news/rbi-2027-recruitment-calendar-out-for-grade-a-grade-b/) | EduTap | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0529 | Grade B (Direct Recruit) - General | EduTap GA analysis | [open](https://edutap.in/news/rbi-grade-b-phase-1-2026-exam-complete-ga-analysis/) | EduTap | - | - | 2026-12-23 | RECONSTRUCTED | - |
| 0530 | The December 2026 officers recruitment: Grade A (Direct Recruit) - General, CSG cadre | EduTap eligibility | [open](https://edutap.in/rbi-grade-a/eligibility/) | EduTap | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0531 | The December 2026 officers recruitment: Grade A (Direct Recruit) - General, CSG cadre | title not captured; address reads "notification" | [open](https://edutap.in/rbi-grade-a/notification/) | EduTap | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0532 | Grade B (Direct Recruit) - General | title not captured; address reads "eligibility criteria" | [open](https://edutap.in/rbi-grade-b/eligibility-criteria/) | EduTap | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0533 | RBI departments | Job profile | [open](https://edutap.in/rbi-grade-b/job-profile/) | EduTap | - | - | 2026-12-23 | REPORTED-T3 | coaching site |
| 0534 | Topic map | EduTap pattern | [open](https://edutap.in/rbi-grade-b/pattern/) | EduTap | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0535 | Comparable gross and in-hand at joining: In-hand claims seen elsewhere | search digest of EduTap, PracticeMock and others | [open](https://edutap.in/sbi-po/salary/) | EduTap | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0536 | Topic map | title not captured; address reads "exam analysis" | [open](https://edutap.in/sebi-grade-a/exam-analysis/) | EduTap | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0537 | Expected next cycle | SEBI Grade A notification page | [open](https://edutap.in/sebi-grade-a/notification/) | EduTap | - | 2026 | 2026-12-23 | REPORTED-T3 | PROJECTION; not borne out so far |

### PracticeMock (19)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0538 | RBI Grade A duties, promotion | Job profile | [open](https://www.practicemock.com/blog/rbi-grade-a-job-profile/) | PracticeMock | 2026 | 2026 | 2026-12-23 | REPORTED-T3 | estimate only |
| 0539 | SBI clerk promotion | Career growth page | [open](https://www.practicemock.com/blog/sbi-clerk-career-growth-and-promotions/) | PracticeMock | 2026 | - | 2026-12-23 | REPORTED-T3 | salary.md figure |
| 0540 | PFRDA 2026 General stream accepts B.E. | PFRDA 2026 General stream accepts B.E. | [open](https://www.practicemock.com/blog/pfrda-grade-a-eligibility-criteria-2026/) | PracticeMock | 2026-09 | 2026 | 2026-12-23 | REPORTED-T3 | some sites list only master's |
| 0541 | PFRDA 2026 posts, dates, fee | PFRDA 2026 posts | [open](https://www.practicemock.com/blog/pfrda-grade-a-notification-2026/) | PracticeMock | 2026-09 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0542 | PO history: vacancies, applicants, dates, cut-offs: Dates by cycle | title not captured; address reads "ibps po 2021 xi final result 2022 out check out marks scorecard" | [open](https://www.practicemock.com/blog/ibps-po-2021-xi-final-result-2022-out-check-out-marks-scorecard/) | PracticeMock | - | XI | 2026-12-23 | REPORTED-T3 | - |
| 0543 | Officer Scale I (Assistant Manager): Cutoffs: Gujarat, Officer Scale I | title not captured; address reads "ibps rrb po cut off" | [open](https://www.practicemock.com/blog/ibps-rrb-po-cut-off/) | PracticeMock | - | XIV; XIII; XII; XI; X | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0544 | Officer Scale I (Assistant Manager): Syllabus | title not captured; address reads "ibps rrb po exam analysis 2024 3rd august 1st shift" | [open](https://www.practicemock.com/blog/ibps-rrb-po-exam-analysis-2024-3rd-august-1st-shift/) | PracticeMock | - | XIII | 2026-12-23 | RECONSTRUCTED | - |
| 0545 | Topic map; Pace, rules, difficulty | PracticeMock mains | [open](https://www.practicemock.com/blog/ibps-rrb-po-mains-exam-analysis-2026/) | PracticeMock | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0546 | 2025 PK counts, set A | IBPS SO Mains Exam Analysis 2025 | [open](https://www.practicemock.com/blog/ibps-so-mains-exam-analysis-2025/) | PracticeMock | - | 2025 | 2026-12-23 | RECONSTRUCTED | differs from S35 (IDs as in ibps_so.md) |
| 0547 | XVI mains difficulty | IBPS SO Mains Exam Analysis 2026 | [open](https://www.practicemock.com/blog/ibps-so-mains-exam-analysis-2026/) | PracticeMock | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0548 | NABARD Grade A, Assistant Manager (Advt No. 06/Grade A/2026-27) | title not captured; address reads "nabard grade a notification 2026" | [open](https://www.practicemock.com/blog/nabard-grade-a-notification-2026/) | PracticeMock | - | 2026 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0549 | NABARD Grade A: history and cut-offs | title not captured; address reads "nabard grade a result" | [open](https://www.practicemock.com/blog/nabard-grade-a-result/) | PracticeMock | - | 2023 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0550 | Progression at joining, 5, 10 and 15 years | title not captured; address reads "promotion of rbi grade b officers" | [open](https://www.practicemock.com/blog/promotion-of-rbi-grade-b-officers/) | PracticeMock | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0551 | Topic map | title not captured; address reads "amp" | [open](https://www.practicemock.com/blog/rbi-grade-b-exam-analysis-2026-out-13-june/amp/) | PracticeMock | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0552 | Grade B (Direct Recruit) - General | PracticeMock five-year analysis | [open](https://www.practicemock.com/blog/rbi-grade-b-exam-analysis-past-5-years/) | PracticeMock | - | - | 2026-12-23 | RECONSTRUCTED | - |
| 0553 | Other RBI routes | title not captured; address reads "rbi lateral recruitment" | [open](https://www.practicemock.com/blog/rbi-lateral-recruitment/) | PracticeMock | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0554 | Topic map | PracticeMock mains | [open](https://www.practicemock.com/blog/sbi-clerk-mains-exam-analysis-2026/) | PracticeMock | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0555 | SBI Probationary Officer (PO): Cutoffs | title not captured; address reads "sbi po mains cut off" | [open](https://www.practicemock.com/blog/sbi-po-mains-cut-off/) | PracticeMock | - | 2021-22 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0556 | Topic map | title not captured; address reads "sidbi grade a exam analysis 2025" | [open](https://www.practicemock.com/blog/sidbi-grade-a-exam-analysis-2025/) | PracticeMock | - | 2025 | 2026-12-23 | REPORTED-T3 | - |

### Physics Wallah (17)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0557 | IRDAI 2024 fee | IRDAI 2024 fee | [open](https://www.pw.live/banking/exams/irdai-assistant-manager-recruitment-2024) | Physics Wallah | 2024-08 | 2024 | 2026-12-23 | REPORTED-T3 | - |
| 0558 | NIACL 2025 pattern and dates | NIACL 2025 pattern and dates | [open](https://www.pw.live/banking/exams/niacl-ao-notification) | Physics Wallah | 2025 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0559 | Grade B (Direct Recruit) - General | title not captured; address reads "rbi officer grade b" | [open](https://www.pw.live/banking-exam/rbi-officer-grade-b) | Physics Wallah | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0560 | CSA history: vacancies, applicants, dates, cut-offs: Gujarat cut-offs | title not captured; address reads "ibps clerk cut off" | [open](https://www.pw.live/banking/exams/ibps-clerk-cut-off) | Physics Wallah | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0561 | PO syllabus and topic pattern: topics, 2026 cycle (memory-based, coaching sites) | PW 2025 - title not captured; address reads "ibps po mains exam analysis 2025 12 october shift 1" | [open](https://www.pw.live/banking/exams/ibps-po-mains-exam-analysis-2025-12-october-shift-1) | Physics Wallah | - | - | 2026-12-23 | RECONSTRUCTED | - |
| 0562 | PO syllabus and topic pattern: topics, 2026 cycle (memory-based, coaching sites) | PW Main - title not captured; address reads "ibps po mains exam analysis 2026" | [open](https://www.pw.live/banking/exams/ibps-po-mains-exam-analysis-2026) | Physics Wallah | - | - | 2026-12-23 | RECONSTRUCTED | Holds one side of a recorded conflict |
| 0563 | Topic map | PW quant paper | [open](https://www.pw.live/banking/exams/ibps-po-quant-memorybased-paper-2026) | Physics Wallah | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0564 | Topic map; Pace, rules, difficulty | title not captured; address reads "ibps rrb clerk prelims exam analysis 2026 6 december shift 1" | [open](https://www.pw.live/banking/exams/ibps-rrb-clerk-prelims-exam-analysis-2026-6-december-shift-1) | Physics Wallah | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0565 | Officer Scale I (Assistant Manager): Syllabus | title not captured; address reads "ibps rrb po prelims exam analysis 2025 shift 2 23 nov" | [open](https://www.pw.live/banking/exams/ibps-rrb-po-prelims-exam-analysis-2025-shift-2-23-nov) | Physics Wallah | - | XIV | 2026-12-23 | RECONSTRUCTED | - |
| 0566 | Grade B (Direct Recruit) - General | PW salary page | [open](https://www.pw.live/banking/exams/rbi-grade-b-salary) | Physics Wallah | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0567 | SBI Junior Associate (Customer Support & Sales) — "SBI Clerk": Cutoffs — , incomplete | title not captured; address reads "sbi clerk cut off" | [open](https://www.pw.live/banking/exams/sbi-clerk-cut-off) | Physics Wallah | - | 2025 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0568 | Topic map | PW prelims | [open](https://www.pw.live/banking/exams/sbi-clerk-prelims-exam-analysis-26-september-2026-shift-1) | Physics Wallah | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0569 | Topic map | PW mains - title not captured; address reads "sbi po mains exam analysis 2026" | [open](https://www.pw.live/banking/exams/sbi-po-mains-exam-analysis-2026) | Physics Wallah | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0570 | Other RBI routes | title not captured; address reads "rbi technical recruitment 2026" | [open](https://www.pw.live/gate/exams/rbi-technical-recruitment-2026) | Physics Wallah | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0571 | PO history: vacancies, applicants, dates, cut-offs: Dates by cycle | title not captured; address reads "ibps po prelims result 2026 declared ibps in scorecard cut off" | [open](https://www.pw.live/news/ibps-po-prelims-result-2026-declared-ibps-in-scorecard-cut-off) | Physics Wallah | - | XVI | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0572 | SBI Junior Associate (Customer Support & Sales) — "SBI Clerk": Cutoffs — , incomplete | 73.25 / 73.25 of 100 | [open](https://www.pw.live/news/sbi-clerk-prelims-cut-off-2026-state-wise-category-wise) | Physics Wallah | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0573 | SBI Probationary Officer (PO): Paper analysis | title not captured; address reads "sbi po prelims exam analysis 2026 shift 1 2 student reaction good attempts difficulty level" | [open](https://www.pw.live/news/sbi-po-prelims-exam-analysis-2026-shift-1-2-student-reaction-good-attempts-difficulty-level) | Physics Wallah | - | - | 2026-12-23 | RECONSTRUCTED | - |

### The Kanal (13)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0574 | SBI sales pressure | SBI Life targets report | [open](https://thekanal.in/en-IN/details/sbi-life-cross-selling-targets-spark-concerns-among-bankers) | The Kanal | 2025-01 | - | 2026-12-23 | ANECDOTAL-T4 | - |
| 0575 | Gujarat Gramin Bank staff requests | Staff bodies report | [open](https://thekanal.in/en-IN/details/gujarat-gramin-bank-staff-bodies-seek-resolution-of-key-hr-transfer-and-policy-issues-87025) | The Kanal | 2025-11 | - | 2026-12-23 | ANECDOTAL-T4 | - |
| 0576 | RRB transfer practice | Transfer report | [open](https://thekanal.in/en-IN/details/transfer-non-compliance-in-rrbs-sparks-discontent-61521) | The Kanal | 2025-11 | - | 2026-12-23 | ANECDOTAL-T4 | - |
| 0577 | Long hours, Kerala | AIBOC Kerala report | [open](https://thekanal.in/en-IN/details/aiboc-keralam-urges-govt-to-exempt-bank-officers-and-staff-from-census-2027-duty-27385) | The Kanal | 2026 | - | 2026-12-23 | ANECDOTAL-T4 | same body as J57 (IDs as in jobs_careers.md) |
| 0578 | Long hours | AIBOC statement report | [open](https://thekanal.in/en-IN/details/aiboc-demands-immediate-action-to-end-workplace-harassment-and-human-rights-violations-in-banks-97722) | The Kanal | 2026-11 | - | 2026-12-23 | ANECDOTAL-T4 | - |
| 0579 | Bank insurance targets | Insurance targets report | [open](https://thekanal.in/en-IN/details/are-insurance-sales-targets-pushing-bank-employees-towards-unethical-practices-60182) | The Kanal | - | - | 2026-12-23 | ANECDOTAL-T4 | - |
| 0580 | RRB parity with sponsor banks | title not captured; address reads "chhattisgarh rajya gramin bank officers seek implementation of petrol allowance 4462" | [open](https://thekanal.in/en-IN/details/chhattisgarh-rajya-gramin-bank-officers-seek-implementation-of-petrol-allowance-4462) | The Kanal | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0581 | RRB sales pressure | APGVB and TGB report | [open](https://thekanal.in/en-IN/details/cross-selling-pressure-on-apgvb-and-tgb-employees) | The Kanal | - | - | 2026-12-23 | ANECDOTAL-T4 | J46 (IDs as in jobs_careers.md) |
| 0582 | Hours and sales | Public sector bank employees' report | [open](https://thekanal.in/en-IN/details/every-day-is-a-pressure-cooker-situation-psb-employees-flag-intense-targets-sales-pressure-long-working-hours-36863) | The Kanal | - | - | 2026-12-23 | ANECDOTAL-T4 | targets unconfirmed |
| 0583 | RRB leave and targets | March closing report | [open](https://thekanal.in/en-IN/details/march-closing-pressure-rrb-employees-denied-leave-amid-npa-recovery-and-insurance-targets) | The Kanal | - | - | 2026-12-23 | ANECDOTAL-T4 | J46 (IDs as in jobs_careers.md) |
| 0584 | RRB parity with sponsor banks | title not captured; address reads "regional rural banks finally granted 12th bps pay and allowance" | [open](https://thekanal.in/en-IN/details/regional-rural-banks-finally-granted-12th-bps-pay-and-allowance) | The Kanal | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0585 | RRB parity with sponsor banks | title not captured; address reads "rrb bankers strongly demand parity and immediate extension of benefits from 12th bipartite settlement" | [open](https://thekanal.in/en-IN/details/rrb-bankers-strongly-demand-parity-and-immediate-extension-of-benefits-from-12th-bipartite-settlement) | The Kanal | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0586 | RRB parity with sponsor banks | title not captured; address reads "sbi assures early resolution of pending 12th bipartite settlement and 9th joint note benefits in sponsored rrb" | [open](https://thekanal.in/en-IN/details/sbi-assures-early-resolution-of-pending-12th-bipartite-settlement-and-9th-joint-note-benefits-in-sponsored-rrbs-74808) | The Kanal | - | - | 2026-12-23 | REPORTED-T3 | - |

### Careers360 (11)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0587 | LIC 2019, 2020 vacancies | LIC 2019 - title not captured; address reads "lic aao vacancy" | [open](https://competition.careers360.com/articles/lic-aao-vacancy) | Careers360 | 2026 | 2019-2020 | 2026-12-23 | REPORTED-T3 | - |
| 0588 | Officer Scale I (Assistant Manager): Cutoffs: Gujarat, Officer Scale I | title not captured; address reads "ibps rrb cutoff" | [open](https://competition.careers360.com/articles/ibps-rrb-cutoff) | Careers360 | - | X | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0589 | Topic map | Careers360 paper | [open](https://competition.careers360.com/articles/ibps-rrb-po-memory-based-questions-2026-with-solution-pdf-1) | Careers360 | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0590 | CSA history: vacancies, applicants, dates, cut-offs: Dates by cycle | Careers360 XIV result | [open](https://news.careers360.com/ibps-clerk-mains-result-2025-out-at-ibpsonline-ibps-in-download-scorecard-april-30) | Careers360 | - | XIV | 2026-12-23 | REPORTED-T3 | - |
| 0591 | CSA history: vacancies, applicants, dates, cut-offs: Dates by cycle | Careers360 extension | [open](https://news.careers360.com/ibps-crp-csa-2025-registration-deadline-to-august-28-apply-on-ibps-in/amp) | Careers360 | - | XV | 2026-12-23 | REPORTED-T3 | - |
| 0592 | PO history: vacancies, applicants, dates, cut-offs: Dates by cycle | title not captured; address reads "ibps po prelims 2024 results declared at ibpsin main exam on november 30" | [open](https://news.careers360.com/ibps-po-prelims-2024-results-declared-at-ibpsin-main-exam-on-november-30) | Careers360 | - | XIV | 2026-12-23 | REPORTED-T3 | - |
| 0593 | Officer Scale I (Assistant Manager): Dates by cycle, Scale I | title not captured; address reads "amp" | [open](https://news.careers360.com/ibps-rrb-po-exam-analysis-2022-for-august-20-know-difficulty-level-good-attempts/amp) | Careers360 | - | XI | 2026-12-23 | REPORTED-T3 | - |
| 0594 | NABARD Grade A: history and cut-offs | title not captured; address reads "amp" | [open](https://news.careers360.com/nabard-grade-2020-notification-released-registration-begins-from-jan-10/amp) | Careers360 | - | 2020 | 2026-12-23 | REPORTED-T3 | - |
| 0595 | NABARD Grade A: history and cut-offs | title not captured; address reads "amp" | [open](https://news.careers360.com/nabard-recruitment-2021-apply-online-for-162-grade-and-b-posts/amp) | Careers360 | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0596 | Grade B (Direct Recruit) - General | Careers360 for 2021 | [open](https://news.careers360.com/rbi-grade-b-phase-2-2021-result-declared-rbiorgin-check-details-here) | Careers360 | - | PY 2021 | 2026-12-23 | REPORTED-T3 | - |
| 0597 | Other RBI routes | title not captured; address reads "rbi lateral recruitment 2020 apply online for 39 consultant specialist analyst posts" | [open](https://news.careers360.com/rbi-lateral-recruitment-2020-apply-online-for-39-consultant-specialist-analyst-posts) | Careers360 | - | 2020 | 2026-12-23 | REPORTED-T3 | - |

### FreeJobAlert (11)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0598 | IBPS own posts: eligibility | IBPS own posts | [open](https://www.freejobalert.com/articles/ibps-recruitment-2026-apply-online-for-assistant-programming-assistant-and-more-posts-3076652) | FreeJobAlert | 2026 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0599 | NaBFID 2026 Senior Analyst | NaBFID 2026 Senior Analyst | [open](https://www.freejobalert.com/articles/nabfid-officers-senior-analyst-recruitment-2026-apply-online-for-29-posts-3041856) | FreeJobAlert | 2026-03 | 2026 | 2026-12-23 | REPORTED-T3 | 25 v 29 posts |
| 0600 | BoB Local Bank Officer: 2,482 | BoB Local Bank Officer | [open](https://www.freejobalert.com/articles/bank-of-baroda-lbo-recruitment-2026-apply-online-for-2482-local-bank-officer-posts-3063349) | FreeJobAlert | 2026-08 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0601 | Canara: Internal Ombudsman, Chief Digital Officer | Canara - title not captured; address reads "canara bank recruitment 2026 apply online for 2 internal ombudsman chief digital officer posts 3093566" | [open](https://www.freejobalert.com/articles/canara-bank-recruitment-2026-apply-online-for-2-internal-ombudsman-chief-digital-officer-posts-3093566) | FreeJobAlert | 2026-12 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0602 | XVI mains | IBPS SO Mains Cut Off 2026 | [open](https://www.freejobalert.com/articles/ibps-so-mains-cut-off-2026-3090944) | FreeJobAlert | 2026-12 | 2026 | 2026-12-23 | REPORTED-T3 | release 15 or 16 December |
| 0603 | IPPB Cyber Security Expert | IPPB Cyber Security Expert | [open](https://www.freejobalert.com/articles/ippb-cyber-security-expert-recruitment-2026-3087984) | FreeJobAlert | 2026-12 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0604 | NHB deputation closing date | NHB deputation closing date | [open](https://www.freejobalert.com/articles/nhb-recruitment-2026-general-manager-and-assistant-general-manager-3092077) | FreeJobAlert | 2026-12 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0605 | Grade B (Direct Recruit) - General | title not captured; address reads "rbi grade b expected cut off 2026 3053911" | [open](https://www.freejobalert.com/articles/rbi-grade-b-expected-cut-off-2026-3053911) | FreeJobAlert | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0606 | Other RBI routes | title not captured; address reads "rbi young professional recruitment 2026 apply online for 12 posts 3054151" | [open](https://www.freejobalert.com/articles/rbi-young-professional-recruitment-2026-apply-online-for-12-posts-3054151) | FreeJobAlert | - | 2026 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0607 | SBI Junior Associate (Customer Support & Sales) — "SBI Clerk": Vacancies and dates by cycle | title not captured; address reads "sbi clerk prelims cut off 2026 3082505" | [open](https://www.freejobalert.com/articles/sbi-clerk-prelims-cut-off-2026-3082505) | FreeJobAlert | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0608 | SBI Probationary Officer (PO): Cutoffs | 66.25 / 66.00 of 100 | [open](https://www.freejobalert.com/articles/sbi-po-prelims-cut-off-2026-3065831) | FreeJobAlert | - | 2026-27 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |

### ixamBee (10)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0609 | AIC eligibility; 2026 not notified | AIC eligibility; 2026 not notified | [open](https://www.ixambee.com/exams/aic-eligibility-criteria) | ixamBee | 2026 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0610 | NABARD work, probation | Work profile page | [open](https://www.ixambee.com/blog/nabard-grade-a-b-salary-work-profile-postings-benefits) | ixamBee | older | - | 2026-12-23 | REPORTED-T3 | - |
| 0611 | Grade B (Direct Recruit) - General | title not captured; address reads "rbi grade b previous year cutoffs all that you need to know" | [open](https://www.ixambee.com/blog/rbi-grade-b-previous-year-cutoffs-all-that-you-need-to-know) | ixamBee | - | PY 2023 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0612 | PO history: vacancies, applicants, dates, cut-offs: Dates by cycle | title not captured; address reads "ibps po previous year cut off" | [open](https://www.ixambee.com/exams/ibps-po-previous-year-cut-off) | ixamBee | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0613 | Officer Scale I (Assistant Manager): Cutoffs: Gujarat, Officer Scale I | title not captured; address reads "ibps rrb officer scale 1 previous year cut off" | [open](https://www.ixambee.com/exams/ibps-rrb-officer-scale-1-previous-year-cut-off) | ixamBee | - | XI; XIII | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0614 | XV prelims sectionals | IBPS SO previous year cut-off | [open](https://www.ixambee.com/exams/ibps-so-previos-year-cut-off) | ixamBee | - | 2025 | 2026-12-23 | REPORTED-T3 | 2025 final appears to be maximum scores |
| 0615 | NABARD Grade A: history and cut-offs | Phase cut-offs | [open](https://www.ixambee.com/exams/nabard-grade-a-exam-previous-year-cut-off) | ixamBee | - | 2025 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0616 | The December 2026 officers recruitment: Grade A (Direct Recruit) - General, CSG cadre | title not captured; address reads "rbi grade a syllabus and exam pattern" | [open](https://www.ixambee.com/exams/rbi-grade-a-syllabus-and-exam-pattern) | ixamBee | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0617 | Grade B (Direct Recruit) - General | title not captured; address reads "rbi grade b exam pattern" | [open](https://www.ixambee.com/exams/rbi-grade-b-exam-pattern) | ixamBee | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0618 | SBI Probationary Officer (PO): Cutoffs | title not captured; address reads "sbi po previous year cut off" | [open](https://www.ixambee.com/exams/sbi-po-previous-year-cut-off) | ixamBee | - | - | 2026-12-23 | REPORTED-T3 | - |

### Mahendras (10)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0619 | Total hours | title not captured; address reads "how to prepare for ibps po 2026 proven strategies from toppers complete guide" | [open](https://www.mahendras.org/blogs/how-to-prepare-for-ibps-po-2026-proven-strategies-from-toppers-complete-guide) | Mahendras | - | - | 2026-12-23 | ANECDOTAL-T4 | - |
| 0620 | Topic map | title not captured; address reads "ibps clerk exam analysis" | [open](https://www.mahendras.org/blogs/ibps-clerk-exam-analysis) | Mahendras | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0621 | PO history: vacancies, applicants, dates, cut-offs: Overall cut-offs | title not captured; address reads "ibps po previous year cut off" | [open](https://www.mahendras.org/blogs/ibps-po-previous-year-cut-off) | Mahendras | - | XI; XII; XIII; XIV; XV; XVI | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0622 | Officer Scale I (Assistant Manager): Cutoffs: Gujarat, Officer Scale I | title not captured; address reads "ibps rrb po final result" | [open](https://www.mahendras.org/blogs/ibps-rrb-po-final-result) | Mahendras | - | XIV | 2026-12-23 | REPORTED-T3 | - |
| 0623 | 2024 and 2025 finals; XVI prelims | IBPS SO Previous Year Cut Off | [open](https://www.mahendras.org/blogs/ibps-so-cut-off) | Mahendras | - | 2024-2026 | 2026-12-23 | REPORTED-T3 | 2025 final differs from S25 (IDs as in ibps_so.md) |
| 0624 | Grade B (Direct Recruit) - General | title not captured; address reads "rbi grade b eligibility criteria" | [open](https://www.mahendras.org/blogs/rbi-grade-b-eligibility-criteria) | Mahendras | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0625 | Grade B (Direct Recruit) - General | title not captured; address reads "rbi grade b previous year cut off" | [open](https://www.mahendras.org/blogs/rbi-grade-b-previous-year-cut-off) | Mahendras | - | PY 2021; PY 2022; PY 2023; PY 2024 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0626 | SBI Junior Associate (Customer Support & Sales) — "SBI Clerk": Cutoffs — , incomplete | title not captured; address reads "sbi clerk cut off" | [open](https://www.mahendras.org/blogs/sbi-clerk-cut-off) | Mahendras | - | 2025 | 2026-12-23 | REPORTED-T3 | - |
| 0627 | SBI Probationary Officer (PO): Cutoffs | 75.00 / 69.50 of 250 | [open](https://www.mahendras.org/blogs/sbi-po-cut-off) | Mahendras | - | 2025-26; 2024-25; 2023-24; 2022-23; 2021-22 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0628 | SBI Probationary Officer (PO): Cutoffs | title not captured; address reads "sbi po previous year cut off" | [open](https://www.mahendras.org/blogs/sbi-po-previous-year-cut-off) | Mahendras | - | 2025-26; 2023-24; 2022-23; 2021-22; 2024-25 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |

### Shiksha (8)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0629 | CSA history: vacancies, applicants, dates, cut-offs: Dates by cycle | title not captured; address reads "ibps clerk exam" | [open](https://www.shiksha.com/exams/ibps-clerk-exam?id=193946) | Shiksha | - | XV | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0630 | PO history: vacancies, applicants, dates, cut-offs: Sectional cut-offs | title not captured; address reads "ibps po exam cutoff" | [open](https://www.shiksha.com/exams/ibps-po-exam-cutoff) | Shiksha | - | XVI | 2026-12-23 | REPORTED-T3 | - |
| 0631 | PO history: vacancies, applicants, dates, cut-offs: Dates by cycle | title not captured; address reads "ibps po exam results" | [open](https://www.shiksha.com/exams/ibps-po-exam-results) | Shiksha | - | XV | 2026-12-23 | REPORTED-T3 | - |
| 0632 | Pace, rules, difficulty | title not captured; address reads "sbi po exam analysis" | [open](https://www.shiksha.com/exams/sbi-po-exam-analysis) | Shiksha | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0633 | SBI Probationary Officer (PO): Cutoffs | title not captured; address reads "sbi po exam cutoff" | [open](https://www.shiksha.com/exams/sbi-po-exam-cutoff) | Shiksha | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0634 | SBI Probationary Officer (PO): Paper analysis | shiksha 2 Aug | [open](https://www.shiksha.com/sarkari-exams/articles/sbi-po-aug-2-prelims-exam-analysis-2026-blogId-237709) | Shiksha | - | - | 2026-12-23 | RECONSTRUCTED | - |
| 0635 | Topic map | title not captured; address reads "sbi po prelims analysis 2026 august 1 blogId 237665" | [open](https://www.shiksha.com/sarkari-exams/articles/sbi-po-prelims-analysis-2026-august-1-blogId-237665) | Shiksha | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0636 | PO history: vacancies, applicants, dates, cut-offs: Applicants (official figures only) | title not captured; address reads "50 lakh candidates registered for various ibps exams in 2020 21 comparatively lower than 2019 20 blogId 62325" | [open](https://www.shiksha.com/sarkari-exams/banking/articles/50-lakh-candidates-registered-for-various-ibps-exams-in-2020-21-comparatively-lower-than-2019-20-blogId-62325) | Shiksha | - | 2020-21 (IBPS year) | 2026-12-23 | REPORTED-T3 | - |

### Anuj Jindal (7)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0637 | DEPR/DSIM criteria | Copy of eligibility annex | [open](https://anujjindal.in/wp-content/uploads/2026/04/Official-RBI-Grade-B-Eligbility-Criteria-2026-PDF.pdf) | Anuj Jindal | 2026-04 | 2026 | 2026-12-23 | REPORTED-T3 | DEPR MBA route |
| 0638 | RBI Grade B probation; RBI Grade B rules, fee; OBC certificate window, probation | Grade B 2026 notice, copy | [open](https://anujjindal.in/wp-content/uploads/2026/04/Official-RBI-Grade-B-Notification-2026.pdf) | Anuj Jindal | 2026-04-29 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0639 | RBI Assistant | Any degree, 50% | [open](https://anujjindal.in/rbi-assistant-complete-info/) | Anuj Jindal | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0640 | The December 2026 officers recruitment: Grade A (Direct Recruit) - General, CSG cadre | eligibility guide | [open](https://anujjindal.in/rbi-grade-a-eligibility-criteria/) | Anuj Jindal | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0641 | Grade B (Direct Recruit) - General | title not captured; address reads "rbi grade b apply online eligibility admit card" | [open](https://anujjindal.in/rbi-grade-b-apply-online-eligibility-admit-card/) | Anuj Jindal | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0642 | Grade B (Direct Recruit) - General | Anuj Jindal dates page | [open](https://anujjindal.in/rbi-grade-b-notification-exam-dates-job-profile/) | Anuj Jindal | - | PY 2021; PY 2022; PY 2023; PY 2024; PY 2025 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0643 | Grade B (Direct Recruit) - General | Anuj Jindal results page | [open](https://anujjindal.in/rbi-grade-b-question-papers-result/) | Anuj Jindal | - | PY 2021; PY 2022; PY 2023; PY 2024; PY 2025; PY 2026 | 2026-12-23 | REPORTED-T3 | - |

### Business Standard (6)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0644 | Second and fourth Saturdays | RBI statement | [open](https://www.business-standard.com/article/pti-stories/no-5-day-a-week-in-commercial-banks-rbi-119042000679_1.html) | Business Standard | 2019-04 | - | 2026-12-23 | REPORTED-T3 | old |
| 0645 | Bank transfer advisory | FinMin advisory report | [open](https://www.business-standard.com/industry/banking/finmin-issues-advisory-to-banks-to-promote-transparency-in-transfer-policy-124112601354_1.html) | Business Standard | 2024-11-26 | - | 2026-12-23 | REPORTED-T3 | - |
| 0646 | January strike | Strike report | [open](https://www.business-standard.com/industry/banking/bank-unions-to-go-on-nationwide-strike-on-jan-27-over-five-day-work-week-126012200488_1.html) | Business Standard | 2026-01-22 | - | 2026-12-23 | REPORTED-T3 | - |
| 0647 | RBI association demands | HR policy report | [open](https://www.business-standard.com/finance/news/rbi-officers-seek-hr-policy-review-time-bound-promotions-up-to-grade-e-126081001796_1.html) | Business Standard | 2026-08-10 | - | 2026-12-23 | REPORTED-T3 | - |
| 0648 | OBC-NCL and the creamy-layer test | title not captured; address reads "need of the hour to revise creamy layer ceiling for obcs parl panel 125080800995 1" | [open](https://www.business-standard.com/india-news/need-of-the-hour-to-revise-creamy-layer-ceiling-for-obcs-parl-panel-125080800995_1.html) | Business Standard | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0649 | OBC-NCL and the creamy-layer test | Business Standard topic page | [open](https://www.business-standard.com/topic/obc-creamy-layer) | Business Standard | - | - | 2026-12-23 | REPORTED-T3 | - |

### Guidely (6)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0650 | XIII mains, 2024 final, some XVI sectionals | IBPS SO Cut Off | [open](https://guidely.in/exams/bank-insurance/ibps-so-cut-off) | Guidely | - | 2023-2026 | 2026-12-23 | REPORTED-T3 | - |
| 0651 | RBI Assistant | title not captured; address reads "rbi assistant cut off" | [open](https://guidely.in/exams/bank-insurance/rbi-assistant-cut-off) | Guidely | - | 2021-22 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0652 | Topic map | Guidely mains | [open](https://guidely.in/exams/bank-insurance/rbi-assistant-exam-analysis) | Guidely | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0653 | RBI Assistant | Guidely vacancies | [open](https://guidely.in/exams/bank-insurance/rbi-assistant-vacancy) | Guidely | - | PY 2025 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0654 | SBI Circle Based Officer (CBO) | title not captured; address reads "sbi cbo cut off" | [open](https://guidely.in/exams/bank-insurance/sbi-cbo-cut-off) | Guidely | - | 2021-22/19; 2020-21 | 2026-12-23 | REPORTED-T3 | - |
| 0655 | Topic map; Pace, rules, difficulty | Guidely mains | [open](https://guidely.in/exams/bank-insurance/sbi-po-mains-exam-analysis) | Guidely | - | - | 2026-12-23 | REPORTED-T3 | - |

### Hello Banker (6)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0656 | Union objections | AIBOC report | [open](https://hellobanker.in/aiboc-protests-against-new-policy-for-specialist-officers-in-banks/) | Hello Banker | 2026 | - | 2026-12-23 | REPORTED-T3 | - |
| 0657 | Specialist career policy | DFS policy report | [open](https://hellobanker.in/dfs-new-policy-on-career-advancement-of-specialist-officers-in-public-sector-banks/) | Hello Banker | 2026-03 | - | 2026-12-23 | REPORTED-T3 | years differ by source |
| 0658 | Specialist service years | Bank of Baroda policy report | [open](https://hellobanker.in/bank-of-baroda-officers-raise-issues-regarding-new-promotion-policy/) | Hello Banker | - | - | 2026-12-23 | REPORTED-T3 | differs from J22 (IDs as in jobs_careers.md) |
| 0659 | Pay scales, DA and allowances now in force: Bipartite Settlement and 10th Joint Note | title not captured; address reads "bms led bank unions submit charter of demand for 13th bps and 10th joint note to iba" | [open](https://hellobanker.in/bms-led-bank-unions-submit-charter-of-demand-for-13th-bps-and-10th-joint-note-to-iba/) | Hello Banker | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0660 | Retirement, medical, leave, housing, loans | Hello Banker on PNB | [open](https://hellobanker.in/pnb-revises-housing-loan-scheme-for-employees-read-details/) | Hello Banker | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0661 | Retirement, medical, leave, housing, loans | on Bank of Baroda | [open](https://hellobanker.in/?p=26093) | Hello Banker | - | - | 2026-12-23 | REPORTED-T3 | - |

### Quora (6)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0662 | Total hours | Quora space | [open](https://aniket11p.quora.com/How-much-time-it-takes-to-complete-bank-PO-preparation) | Quora | - | - | 2026-12-23 | ANECDOTAL-T4 | - |
| 0663 | IT Officer vs IT company | Forum thread | [open](https://www.quora.com/How-good-is-it-to-join-the-Bank-of-Baroda-as-an-IT-officer-Where-will-I-get-a-posting-in-Mumbai) | Quora | - | - | 2026-12-23 | ANECDOTAL-T4 | - |
| 0664 | SBI workload | Forum thread | [open](https://www.quora.com/Many-employees-are-resigning-from-SBI-and-all-have-the-same-reason-i-e-work-pressure-Is-it-true-that-a-PO-really-goes-home-after-7pm) | Quora | - | - | 2026-12-23 | ANECDOTAL-T4 | - |
| 0665 | IT Officer placement | Forum thread | [open](https://www.quora.com/What-is-the-job-description-of-IT-officers-specialist-officers-in-banks) | Quora | - | - | 2026-12-23 | ANECDOTAL-T4 | J36 (IDs as in jobs_careers.md) |
| 0666 | RRB work balance | Forum thread | [open](https://www.quora.com/What-is-the-work-profile-of-a-officer-Scale-I-in-RRB-TN-i-e-Pallavan-or-Pandyan-Grama-Bank-What-is-the-salary-structure-and-promotional-structure) | Quora | - | - | 2026-12-23 | ANECDOTAL-T4 | J31, J33 (IDs as in jobs_careers.md) |
| 0667 | NABARD tenure | Forum thread | [open](https://www.quora.com/Whats-the-transfer-policy-for-N-A-B-A-R-D-officers-with-duration-extension-etc-Is-it-easy-to-get-a-home-state-posting-in-Kerala-And-also-how-long-is-the-training-period-and-the-time-gap-between-the-interview-and-joining) | Quora | - | - | 2026-12-23 | ANECDOTAL-T4 | J69 (IDs as in jobs_careers.md) |

### Scribd uploads (6)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0668 | SBI promotion years | Service conditions copy | [open](https://www.scribd.com/document/816565965/Service-Conditions-of-Sbi-Officers) | Scribd uploads | about 2021 | - | 2026-12-23 | REPORTED-T3 | other copy differs |
| 0669 | OBC-NCL and the creamy-layer test | criteria copy on Scribd | [open](https://www.scribd.com/document/366176759/About-Creamy-Layer) | Scribd uploads | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0670 | Retirement, medical, leave, housing, loans | 2010 joint note copy | [open](https://www.scribd.com/document/577835422/Joint-Note) | Scribd uploads | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0671 | Progression at joining, 5, 10 and 15 years | older policy | [open](https://www.scribd.com/document/666531152/SBT-promotion) | Scribd uploads | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0672 | M25 recalled questions | IT Mains 2025 Memory Based Questions | [open](https://www.scribd.com/document/961305848/IBPS-SO-IT-Mains-2025-Memory-Based-Questions) | Scribd uploads | - | 2025 | 2026-12-23 | RECONSTRUCTED | answer keys unreliable |
| 0673 | M25 recalled questions | IT Mains 2025 Memory Questions | [open](https://www.scribd.com/document/969275152/IBPS-SO-IT-2025) | Scribd uploads | - | 2025 | 2026-12-23 | RECONSTRUCTED | answer keys unreliable |

### StaffNews (6)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0674 | OBC-NCL and the creamy-layer test | title not captured; address reads "obc reservation establishing" | [open](https://www.staffnews.in/2017/10/obc-reservation-establishing.html) | StaffNews | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0675 | Pay scales, DA and allowances now in force: Cited findings: DA | title not captured; address reads "bank dearness allowance for nov 25 to jan 26 2" | [open](https://www.staffnews.in/2025/11/bank-dearness-allowance-for-nov-25-to-jan-26-2.html) | StaffNews | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0676 | Pay scales, DA and allowances now in force: Cited findings: DA | title not captured; address reads "bank dearness allowance for feb 26 under xii bps" | [open](https://www.staffnews.in/2026/02/bank-dearness-allowance-for-feb-26-under-xii-bps.html) | StaffNews | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0677 | Reservation percentage, general standard, relaxations | Staff News, Master Circular 2026 | [open](https://www.staffnews.in/2026/08/reservation-in-posts-and-services-in-the-central-government-dopt-master-circular.html) | StaffNews | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0678 | Pay scales, DA and allowances now in force: Cited findings: DA | November order report | [open](https://www.staffnews.in/2026/11/bank-dearness-allowance-for-nov-26-dec-26-and-jan-27-under-xii-bps.html) | StaffNews | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0679 | Pay scales, DA and allowances now in force: Cited findings: DA | title not captured; address reads "" | [open](https://www.staffnews.in/?p=165666) | StaffNews | - | - | 2026-12-23 | REPORTED-T3 | - |

### MockMentor (5)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0680 | PO history: vacancies, applicants, dates, cut-offs: Dates by cycle | title not captured; address reads "mains result" | [open](https://www.mockmentor.in/ibps-po/mains-result) | MockMentor | - | XVI | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0681 | The December 2026 officers recruitment: Grade A (Direct Recruit) - General, CSG cadre | no past cut-off exists | [open](https://www.mockmentor.in/rbi-grade-a) | MockMentor | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0682 | Grade B (Direct Recruit) - General | title not captured; address reads "cut off" | [open](https://www.mockmentor.in/rbi-grade-b/cut-off) | MockMentor | - | PY 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0683 | Grade B (Direct Recruit) - General | title not captured; address reads "eligibility" | [open](https://www.mockmentor.in/rbi-grade-b/eligibility) | MockMentor | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0684 | Grade B (Direct Recruit) - DEPR and DSIM | title not captured; address reads "rbi grade b depr dsim" | [open](https://www.mockmentor.in/regulatory-exams/rbi-grade-b-depr-dsim) | MockMentor | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |

### PiyushAI (5)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0685 | NABARD fee; Vacancy split, fee | title not captured; address reads "nabard grade a apply online" | [open](https://piyushai.com/nabard-grade-a-apply-online/) | PiyushAI | 2026-12 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0686 | Punjab & Sind Manager IT: 46 posts | Punjab & Sind Manager IT | [open](https://piyushai.com/psb-manager-it-recruitment-2026/) | PiyushAI | 2026-12 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0687 | XVI prelims overall | IT Officer Prelims Cut Off 2026 | [open](https://piyushai.com/ibps-so-it-officer-prelims-cut-off-2026/) | PiyushAI | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0688 | NABARD Grade A: history and cut-offs | final cut-offs | [open](https://piyushai.com/nabard-grade-a-cut-off/) | PiyushAI | - | 2025 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0689 | NABARD Grade A, Assistant Manager (Advt No. 06/Grade A/2026-27) | title not captured; address reads "nabard grade a it officer 2026" | [open](https://piyushai.com/nabard-grade-a-it-officer-2026/) | PiyushAI | - | - | 2026-12-23 | REPORTED-T3 | - |

### AspirantMitraa (4)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0690 | 2025 PK counts, set B | IBPS SO IT Officer Exam Analysis 2025-26 | [open](https://www.aspirantmitraa.com/exams/ibps-so-it-exam-analysis) | AspirantMitraa | - | 2025 | 2026-12-23 | RECONSTRUCTED | differs from S34; gives 1 November as mains date (IDs as in ibps_so.md) |
| 0691 | Grade B (Direct Recruit) - General | title not captured; address reads "rbi grade b cutoff" | [open](https://www.aspirantmitraa.com/exams/rbi-grade-b-cutoff) | AspirantMitraa | - | PY 2025 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0692 | Grade B (Direct Recruit) - General | title not captured; address reads "rbi grade b exam analysis" | [open](https://www.aspirantmitraa.com/exams/rbi-grade-b-exam-analysis) | AspirantMitraa | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0693 | SBI Probationary Officer (PO): Paper analysis | title not captured; address reads "sbi po exam analysis" | [open](https://www.aspirantmitraa.com/exams/sbi-po-exam-analysis) | AspirantMitraa | - | - | 2026-12-23 | RECONSTRUCTED | - |

### LiveLaw (4)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0694 | Reservation percentage, general standard, relaxations | title not captured; address reads "reserved category candidates can claim general seats on merit despite availing relaxation if rules permit supr" | [open](https://www.livelaw.in/amp/supreme-court/reserved-category-candidates-can-claim-general-seats-on-merit-despite-availing-relaxation-if-rules-permit-supreme-court-527574) | LiveLaw | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0695 | OBC-NCL and the creamy-layer test | title not captured; address reads "parental salary alone cant decide obc creamy layer status supreme court 526124" | [open](https://www.livelaw.in/supreme-court/parental-salary-alone-cant-decide-obc-creamy-layer-status-supreme-court-526124) | LiveLaw | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0696 | Reservation percentage, general standard, relaxations | title not captured; address reads "reserved category candidates availing age relaxation barred from migrating to general category seats if rules " | [open](https://www.livelaw.in/supreme-court/reserved-category-candidates-availing-age-relaxation-barred-from-migrating-to-general-category-seats-if-rules-forbid-supreme-court-303357) | LiveLaw | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0697 | OBC-NCL and the creamy-layer test | title not captured; address reads "supreme court clarifies judgment on obc creamy layer computation 557608" | [open](https://www.livelaw.in/top-stories/supreme-court-clarifies-judgment-on-obc-creamy-layer-computation-557608) | LiveLaw | - | - | 2026-12-23 | REPORTED-T3 | - |

### Piyush Wairale (4)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0698 | Bank of India 2026: 205 posts, experience | Bank of India 2026 | [open](https://www.piyushwairale.com/blog/bank-of-india-so-recruitment-2026-205-it-officer-vacancies-eligibility-exam-pattern-apply-online) | Piyush Wairale | 2026-09 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0699 | UIIC 2026: pattern, fee, pay | UIIC 2026 | [open](https://www.piyushwairale.com/blog/uiic-ao-recruitment-2026-225-vacancies-eligibility-exam-pattern-salary) | Piyush Wairale | 2026-09 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0700 | NICL 2026-27: 321 posts, IT, pattern | NICL 2026-27 | [open](https://www.piyushwairale.com/blog/nicl-ao-recruitment-2026) | Piyush Wairale | 2026-10 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0701 | EXIM Digital Technology: posts, age, stipend | EXIM Digital Technology | [open](https://www.piyushwairale.com/blog/exim-bank-mt-digital-technology-2026-9-posts-syllabus-salary) | Piyush Wairale | 2026-11 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |

### Prepp (4)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0702 | Topic map | Prepp paper | [open](https://cdn-images.prepp.in/public/image/IBPS_Clerk_2026_Prelims_Memory_Based_Paper_Oct_11_Shift_3_0d4a9e1956aea49650b24baff6f4fa66.pdf) | Prepp | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0703 | XIV mains; 2022-23 final | IBPS SO Cutoff | [open](https://prepp.in/ibps-so-exam/cutoff) | Prepp | - | 2022-2024 | 2026-12-23 | REPORTED-T3 | column order unclear |
| 0704 | CSA syllabus and topic pattern | title not captured; address reads "e 503 ibps clerk prelims exam analysis 2026 oct 10 shift 1 check difficulty level and good attempts" | [open](https://prepp.in/news/e-503-ibps-clerk-prelims-exam-analysis-2026-oct-10-shift-1-check-difficulty-level-and-good-attempts) | Prepp | - | - | 2026-12-23 | RECONSTRUCTED | - |
| 0705 | RBI Assistant | title not captured; address reads "cutoff" | [open](https://prepp.in/rbi-assistant-recruitment-exam/cutoff) | Prepp | - | 2019-20; 2021-22; 2023 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |

### AffairsCloud (3)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0706 | SIDBI 2022 cycles | AffairsCloud, December 2022 | [open](https://affairscloud.com/jobs/sidbi-assistant-manager-grade-a-recruitment-2022-100-posts/) | AffairsCloud | 2022 | 2022 | 2026-12-23 | REPORTED-T3 | - |
| 0707 | SIDBI 2022 cycles | title not captured; address reads "sidbi grade a recruitment 2022 notification out 100 vacancies" | [open](https://affairscloud.com/jobs/sidbi-grade-a-recruitment-2022-notification-out-100-vacancies/) | AffairsCloud | 2022 | 2022 | 2026-12-23 | REPORTED-T3 | - |
| 0708 | Officer Scale I (Assistant Manager): Cutoffs: Gujarat, Officer Scale I | title not captured; address reads "ibps rrb cut off" | [open](https://affairscloud.com/jobs/ibps-rrb-cut-off) | AffairsCloud | - | - | 2026-12-23 | REPORTED-T3 | - |

### Bankers Club (3)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0709 | PNB promotion years | PNB promotion policy | [open](https://bankersclub.in/pnb-promotion-policy/) | Bankers Club | 2026 | - | 2026-12-23 | REPORTED-T3 | - |
| 0710 | Five-day week status | Status page | [open](https://bankersclub.in/5-days-banking-india/) | Bankers Club | 2026-12 | - | 2026-12-23 | REPORTED-T3 | other sites claim approval |
| 0711 | Progression at joining, 5, 10 and 15 years | title not captured; address reads "bank promotion chart" | [open](https://bankersclub.in/bank-promotion-chart/) | Bankers Club | - | - | 2026-12-23 | REPORTED-T3 | - |

### C4S Courses (3)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0712 | SIDBI cut-offs | title not captured; address reads "sidbi grade a cut off" | [open](https://c4scourses.in/sidbi/sidbi-grade-a-cut-off/) | C4S Courses | not seen | 2024, 2025 | 2026-12-23 | REPORTED-T3 | 2025 publication disputed |
| 0713 | Open for applications on or after 2026-12-23? | title not captured; address reads "notification 2026" | [open](https://c4scourses.in/nabard-grade-a/notification-2026/) | C4S Courses | - | 2026 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0714 | Topic map | C4S recall page | [open](https://c4scourses.in/sidbi/sidbi-previous-year-question-papers/) | C4S Courses | - | - | 2026-12-23 | REPORTED-T3 | - |

### CollegeDekho (3)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0715 | Central List versus Gujarat's state (SEBC) list | title not captured; address reads "obc caste list in gujarat" | [open](https://www.collegedekho.com/articles/obc-caste-list-in-gujarat/) | CollegeDekho | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0716 | Conflicting sectionals | IBPS SO 2026 Cutoff | [open](https://www.collegedekho.com/exam/ibps-so/cutoff) | CollegeDekho | - | unclear | 2026-12-23 | REPORTED-T3 | differs from S16 (IDs as in ibps_so.md) |
| 0717 | SBI Probationary Officer (PO): Cutoffs | title not captured; address reads "cutoff" | [open](https://www.collegedekho.com/exam/sbi-po/cutoff) | CollegeDekho | - | 2023-24 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |

### DeshGujarat (3)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0718 | Certificate: format, issuing office in Gujarat, validity | DeshGujarat, 27.04.2016 | [open](https://deshgujarat.com/2016/04/27/gujarat-govt-extends-obc-creamy-layer-certificate-validity-to-3-years/) | DeshGujarat | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0719 | Certificate: format, issuing office in Gujarat, validity | title not captured; address reads "gujarat fixes 7 day deadline for issuing caste non creamy layer and ews certificates" | [open](https://deshgujarat.com/2026/06/20/gujarat-fixes-7-day-deadline-for-issuing-caste-non-creamy-layer-and-ews-certificates/) | DeshGujarat | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0720 | Central List versus Gujarat's state (SEBC) list | title not captured; address reads "" | [open](https://deshgujarat.com/?p=86674) | DeshGujarat | - | - | 2026-12-23 | REPORTED-T3 | - |

### Glassdoor (3)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0721 | SIDBI reviews | Employer reviews | [open](https://www.glassdoor.co.in/Reviews/SIDBI-Assistant-Manager-Reviews-EI_IE295515.0,5_KO6,23.htm) | Glassdoor | to 2026 | - | 2026-12-23 | ANECDOTAL-T4 | - |
| 0722 | IT Officer reviews | Employer reviews | [open](https://www.glassdoor.co.in/Reviews/Bank-of-Baroda-IT-Officer-Reviews-EI_IE38315.0,14_KO15,25.htm) | Glassdoor | - | - | 2026-12-23 | ANECDOTAL-T4 | very small sample |
| 0723 | Clerk workload | Employer reviews | [open](https://www.glassdoor.com/Reviews/SBI-Junior-Associate-Reviews-EI_IE8899.0,3_KO4,20.htm) | Glassdoor | - | - | 2026-12-23 | ANECDOTAL-T4 | - |

### IndGovtJobs (3)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0724 | NIACL IT 25 posts, category split, qualification | NIACL IT 25 posts | [open](https://www.indgovtjobs.in/2023/07/NIACL-AO-Notification.html) | IndGovtJobs | 2025-08 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0725 | BoB IT: 418 posts | BoB IT - title not captured; address reads "bank of baroda it department" | [open](https://www.indgovtjobs.in/2026/01/bank-of-baroda-it-department.html) | IndGovtJobs | 2026-01 | 2026 | 2026-12-23 | REPORTED-T3 | age 22-32 v 22-28 |
| 0726 | IBBI 2026 contract posts | IBBI 2026 contract posts | [open](https://www.indgovtjobs.in/2026/06/IBBI-Recruitment.html) | IndGovtJobs | 2026-06 | 2026 | 2026-12-23 | REPORTED-T3 | - |

### Publishers with one or two sources (148)

| ID | Claim | Title | URL | Organisation | Published | Recruitment year | Accessed | Label | Conflict |
|---|---|---|---|---|---|---|---|---|---|
| 0727 | Union Bank 2025: 250 IT Assistant Managers | Union Bank 2025 | [open](https://www.aubsp.com/ubi-recruitment/) | AUBSP | 2025-05 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0728 | NIACL 2025: fee, pay scale | NIACL 2025 | [open](https://www.aubsp.com/niacl-recruitment/) | AUBSP | 2025-08 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0729 | SEBI reply | SEBI response report | [open](https://www.businesstoday.in/latest/corporate/story/sebis-responds-to-toxic-work-culture-charges-says-staff-misguided-by-external-elements-to-target-credibility-444492-2024-09-04) | Business Today | 2024-09-04 | - | 2026-12-23 | REPORTED-T3 | J51 (IDs as in jobs_careers.md) |
| 0730 | Strike calls | Strike report | [open](https://www.businesstoday.in/india/story/bank-unions-strike-around-8-lakh-employees-to-agitate-over-5-day-working-week-pli-scheme-pension-issues-551106-2026-08-25) | Business Today | 2026-08-25 | - | 2026-12-23 | REPORTED-T3 | - |
| 0731 | PO history: vacancies, applicants, dates, cut-offs: Dates by cycle | title not captured; address reads "ibps po result" | [open](https://byjus.com/bank-exam/ibps-po-result/) | Byju's | - | XII | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0732 | XI mains; 2021-22 final | IBPS SO Cut Off | [open](https://byjus.com/bank-exam/ibps-so-cut-off/) | Byju's | - | 2021 | 2026-12-23 | REPORTED-T3 | cycle label unclear |
| 0733 | PO history: vacancies, applicants, dates, cut-offs: Vacancies in the document opened | title not captured; address reads "ibps po mt recruitment 2024 for 3955 vacancies" | [open](https://govtjob.co/ibps-po-mt-recruitment-2024-for-3955-vacancies/) | govtjob.co | - | - | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0734 | Grade B (Direct Recruit) - General | GovtJob table | [open](https://govtjob.co/rbi-grade-b-officer-recruitment-2025-for-120-vacancies/) | govtjob.co | - | PY 2025 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0735 | 2023 and 2024 PK topics | IT Officer Mains Exam 2026 | [open](https://itofficerprep.in/exam-pattern/mains/) | IT Officer Prep | - | 2023-2024 | 2026-12-23 | RECONSTRUCTED | - |
| 0736 | XVI prelims overall and sectional | IBPS SO IT Officer Cut Off and Result 2026 | [open](https://itofficerprep.in/ibps-so-it-officer-2026/cut-off/) | IT Officer Prep | - | 2026 | 2026-12-23 | REPORTED-T3 | sectionals differ from S31 (IDs as in ibps_so.md) |
| 0737 | Grade B (Direct Recruit) - General | title not captured; address reads "rbi grade b cutoff" | [open](https://www.kollegeapply.com/exams/rbi-grade-b-cutoff) | kollegeapply.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0738 | SBI Probationary Officer (PO): Cutoffs | title not captured; address reads "sbi po exam cutoff" | [open](https://www.kollegeapply.com/exams/sbi-po-exam-cutoff) | kollegeapply.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0739 | Topic map | KR Logics main | [open](https://krlogicsblog.com/ibps-po-mains-exam-anaysis-2026/) | KR Logics | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0740 | Topic map; Pace, rules, difficulty | KR Logics prelims | [open](https://krlogicsblog.com/sbi-clerk-prelims-exam-analysis-2026/) | KR Logics | - | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0741 | Office Assistant (Multipurpose), Group "B": Cutoffs, Gujarat | title not captured; address reads "ibps rrb clerk" | [open](https://prepzen.in/cut-off/ibps-rrb-clerk/) | prepzen.in | - | X | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0742 | Officer Scale I (Assistant Manager): Cutoffs: Gujarat, Officer Scale I | 59.63 / 59.63 of 200 | [open](https://prepzen.in/cut-off/ibps-rrb-po/gujarat/) | prepzen.in | - | XIV; XIII; XII; XI; X | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0743 | Learning research | Cepeda 2008 | [open](https://pubmed.ncbi.nlm.nih.gov/19076480/) | PubMed | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0744 | Total hours | Macnamara 2014 | [open](https://pubmed.ncbi.nlm.nih.gov/24986855/) | PubMed | - | - | 2026-12-23 | REPORTED-T3 | Finding contested |
| 0745 | GIC Re pay, fee | GIC Re pay | [open](https://www.resultbharat.com/GIC-Scale-I-2024_25.html) | ResultBharat | 2025 | 2024-25 | 2026-12-23 | REPORTED-T3 | fee 1,000 v 1,180 |
| 0746 | XV dates | IBPS SO XV 2025 Final Result | [open](https://www.resultbharat.com/IBPS-CRP-SO-XV-15_2025.html) | ResultBharat | - | 2025 | 2026-12-23 | REPORTED-T3 | close date 28.07.2025 against S8 (IDs as in ibps_so.md) |
| 0747 | Total hours | SATHEE, IIT Kanpur - title not captured; address reads "rank holder interview" | [open](https://ibps.iitk.ac.in/sathee-bank-exam/success-stories/rank-holder-interview/) | SATHEE, IIT Kanpur | - | - | 2026-12-23 | ANECDOTAL-T4 | - |
| 0748 | PO history: vacancies, applicants, dates, cut-offs: Vacancies in the document opened | title not captured; address reads "previous year cutoff" | [open](https://sathee.iitk.ac.in/sathee-bank-exam/bank-exams/ibps-po/ibps-details/previous-year-cutoff/) | SATHEE, IIT Kanpur | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0749 | SBI Probationary Officer (PO): Paper analysis | title not captured; address reads "sbi po mains 2026 ga analysis" | [open](https://www.smartkeeda.com/blog/sbi-po-mains-2026-ga-analysis) | smartkeeda.com | - | - | 2026-12-23 | RECONSTRUCTED | - |
| 0750 | CSA history: vacancies, applicants, dates, cut-offs: Gujarat cut-offs | title not captured; address reads "ibps clerk cut off" | [open](https://www.smartkeeda.com/ibps-clerk-cut-off) | smartkeeda.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0751 | Learning research | What Works Clearinghouse | [open](https://ies.ed.gov/ncee/wwc/Study/89950) | US Institute of Education Sciences | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0752 | Learning research | Rohrer 2020 | [open](https://ies.ed.gov/use-work/awards/interleaved-mathematics-practice?ID=1184) | US Institute of Education Sciences | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0753 | Reservation percentage, general standard, relaxations | title not captured; address reads "union of india v g kiran 2026 insc 15 reserved candidates relaxation 1603633" | [open](https://www.verdictum.in/amp/court-updates/supreme-court/union-of-india-v-g-kiran-2026-insc-15-reserved-candidates-relaxation-1603633) | Verdictum | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0754 | Retirement, medical, leave, housing, loans | title not captured; address reads "mc singla v union of india rbi pension scheme bipartite 1627597" | [open](https://www.verdictum.in/supreme-court/mc-singla-v-union-of-india-rbi-pension-scheme-bipartite-1627597) | Verdictum | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0755 | CSA history: vacancies, applicants, dates, cut-offs: Gujarat cut-offs | title not captured; address reads "cut off" | [open](https://vocab24.com/ibps-clerk/cut-off) | vocab24.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0756 | Grade B (Direct Recruit) - DEPR and DSIM | title not captured; address reads "cut off" | [open](https://vocab24.com/rbi-grade-b/cut-off) | vocab24.com | - | PY 2025; PY 2026 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0757 | LIC site checked 11 Dec 2026, no new notice | LIC site checked 11 Dec 2026 | [open](https://www.9curry.com/exams/lic-aao) | 9curry | 2026-12-11 | 2026 | 2026-12-23 | REPORTED-T3 | contradicts LI5 (IDs as in other_institutions.md) |
| 0758 | Pay scales, DA and allowances now in force: Bipartite Settlement and 10th Joint Note | title not captured; address reads "towards preparation of charter of demandsfor the 13th bipartite wage revision settlementaibeas sub committee f" | [open](https://aibea.in/towards-preparation-of-charter-of-demandsfor-the-13th-bipartite-wage-revision-settlementaibeas-sub-committee-formed/) | aibea.in | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0759 | Staff decline | Memorandum to DFS | [open](https://aiboc.org/wp-content/uploads/2025/03/08_2025_aiboc_Memorandum_DFS.pdf) | AIBOC | 2025-03 | - | 2026-12-23 | ANECDOTAL-T4 | - |
| 0760 | AIC MT 2025: 55 posts, IT 20 (mirror) | AIC MT 2025 | [open](https://sarkari.network/wp-content/uploads/AIC-Official_Advertisement_MT55.pdf) | AIC via mirror | 2025-01 | 2024-25 | 2026-12-23 | REPORTED-T3 | - |
| 0761 | 2018 PK counts | IBPS SO Mains Exam Analysis 28 January 2018 | [open](https://www.aimsuccess.in/2018/01/ibps-so-mains-exam-analysis-28th.html) | Aim Success | 2018-01 | 2017 | 2026-12-23 | RECONSTRUCTED | - |
| 0762 | OBC-NCL and the creamy-layer test | title not captured; address reads "obc mps seek removal of 50 reservation cap quota within quota for women in parliament upendra kushwaha20261223" | [open](https://www.aninews.in/news/national/politics/obc-mps-seek-removal-of-50-reservation-cap-quota-within-quota-for-women-in-parliament-upendra-kushwaha20261223034047/) | aninews.in | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0763 | Joint committee | Committee report | [open](https://apacnewsnetwork.com/2026/09/5-day-banking-week-iba-saturday-bank-holidays/) | APAC News Network | 2026-09 | - | 2026-12-23 | REPORTED-T3 | - |
| 0764 | CSA-XVI vacancies, all India and Gujarat | title not captured; address reads "ibps clerk prelims 2026 day 1 concludes exam rated easy to moderate for 11663 vacancies" | [open](https://articles.findmycollege.com/news/ibps-clerk-prelims-2026-day-1-concludes-exam-rated-easy-to-moderate-for-11663-vacancies/) | articles.findmycollege.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0765 | Learning research | Dunlosky 2013 | [open](https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html) | Association for Psychological Science | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0766 | IT Officer exit account | Interview account | [open](https://www.bankexamstoday.com/2014/03/ibps-it-officer-scale-1-cwe-spl-iii.html) | Bank Exams Today | 2014-03 | 2014 | 2026-12-23 | ANECDOTAL-T4 | old |
| 0767 | Undated PK weights | IBPS SO IT Officer Syllabus | [open](https://www.bankexamstoday.com/2017/11/ibps-so-it-officer-syllabus-2018.html) | BankExamsToday | - | undated | 2026-12-23 | RECONSTRUCTED | - |
| 0768 | Union Bank 2026-27: 395 posts | Union Bank 2026-27 | [open](https://www.bankopedia.co.in/vacancies/union-bank-so-recruitment-2026-27) | Bankopedia | 2026-07 | 2026-27 | 2026-12-23 | REPORTED-T3 | window Jul-Aug v Sep-Oct |
| 0769 | RBI Grade B rules, fee | title not captured; address reads "rbi grade b recruitment" | [open](https://blog.bssei.in/en/rbi-grade-b-recruitment/) | blog.bssei.in | 2026-04-29 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0770 | UIIC 2026: pay, dates | UIIC 2026 | [open](https://brollyexamprep.com/government-exams/insurance/uiic-ao/) | Brolly Exam Prep | 2026-10 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0771 | Pay revision | title not captured; address reads "government clears pay hikes for psgic nabard staff and pension revisions for rbi retirees 512683 2026 01 23" | [open](https://www.businesstoday.in/personal-finance/news/story/government-clears-pay-hikes-for-psgic-nabard-staff-and-pension-revisions-for-rbi-retirees-512683-2026-01-23) | businesstoday.in | 2026-01-23 | - | 2026-12-23 | REPORTED-T3 | - |
| 0772 | Comparable gross and in-hand at joining: Assumptions, the same for every post | title not captured; address reads "new tax regime fy 202627 complete slab rebate marginal relief reference 56353.asp" | [open](https://www.caclubindia.com/articles/new-tax-regime-fy-202627-complete-slab-rebate-marginal-relief-reference-56353.asp) | caclubindia.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0773 | RRB promotion years | High Court judgment page | [open](https://www.casemine.com/judgement/in/5f8f18649fca193b4534d9df) | Casemine | - | - | 2026-12-23 | REPORTED-T3 | 2010 vs 2017 rules |
| 0774 | Reservation percentage, general standard, relaxations | CG Seva on the DoPT Master Circular 2026 | [open](https://cgseva.com/govt-news/dopt-master-circular-reservation-2026) | cgseva.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0775 | Topic map | title not captured; address reads "sebi grade a exam analysis" | [open](https://www.cheggindia.com/govt-exams-blogs/sebi-grade-a-exam-analysis/) | Chegg India | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0776 | LIC 2025: pay, fee, pattern | LIC 2025 - title not captured; address reads "lic aao generalist notification 2025 full official details application guide" | [open](https://www.cmaknowledge.in/2025/08/lic-aao-generalist-notification-2025-full-official-details-application-guide.html) | CMA Knowledge | 2025-08 | 2025-26 | 2026-12-23 | REPORTED-T3 | SC/ST/PwBD fee Rs 85 v nil |
| 0777 | NICL 2026: fee, pay | NICL 2026 | [open](https://www.comerc.in/recruitment/nicl-ao-recruitment-2026/) | Comerc | 2026-10 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0778 | Central List versus Gujarat's state (SEBC) list | constitutionofindia.net, Art. 342A | [open](https://www.constitutionofindia.net/articles/article-342a-socially-and-educationally-backward-classes/) | constitutionofindia.net | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0779 | Grade B (Direct Recruit) - General | title not captured; address reads "syllabus and study materials of reserve bank of india officer grade b phase ii" | [open](https://cracktarget.com/syllabus-and-study-materials-of-reserve-bank-of-india-officer-grade-b-phase-ii/) | cracktarget.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0780 | Pay scales, DA and allowances now in force: Bipartite Settlement and 10th Joint Note | title not captured; address reads "" | [open](https://www.dailyexcelsior.com/?p=2201235) | dailyexcelsior.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0781 | Retirement, medical, leave, housing, loans | title not captured; address reads "pension is deferred wage sc orders higher pensions for bank retirees 4251148" | [open](https://www.deccanherald.com/india/pension-is-deferred-wage-sc-orders-higher-pensions-for-bank-retirees-4251148) | deccanherald.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0782 | Total hours | Hausknecht 2007 | [open](https://depaul.elsevierpure.com/en/publications/retesting-in-selection-a-meta-analysis-of-practice-effects-for-te/) | DePaul University | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0783 | OICL 100 posts, Engineering (IT) 20 | OICL 100 posts | [open](https://enijukti.net/oicl-ao-recruitment-2024/) | Enijukti | 2024 | 2023-24 | 2026-12-23 | REPORTED-T3 | - |
| 0784 | Grade B (Direct Recruit) - DEPR and DSIM | title not captured; address reads "rbi grade b vacancy" | [open](https://entri.app/blog/rbi-grade-b-vacancy/) | Entri | - | PY 2024; PY 2025 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0785 | Total hours | ACT working paper | [open](https://files.eric.ed.gov/fulltext/ED593130.pdf) | ERIC | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0786 | Total hours | ETS 1980 - title not captured; address reads "hvuw" | [open](https://www.ets.org/research/policy_research_reports/publications/report/1980/hvuw.html) | ETS | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0787 | CSA history: vacancies, applicants, dates, cut-offs: Gujarat cut-offs | title not captured; address reads "ibps clerk cut off" | [open](https://examatlas.com/blogs/ibps-clerk-cut-off) | examatlas.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0788 | Officer Scale II (Manager): General Banking Officer and Specialists, including IT: Syllabus | title not captured; address reads "ibps rrb scale 2 it officer" | [open](https://examprepp.com/ibps-rrb-scale-2-it-officer/) | examprepp.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0789 | Canara specialist officers | Canara specialist officers | [open](https://www.freshersvoice.com/canara-bank-so-recruitment) | FreshersVoice | 2025 | 2025 | 2026-12-23 | REPORTED-T3 | age and experience vary |
| 0790 | Learning research | Donoghue and Hattie 2021 | [open](https://www.doi.org/10.3389/feduc.2021.581216) | Frontiers in Education | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0791 | Certificate: format, issuing office in Gujarat, validity | title not captured; address reads "validity period obc certificate" | [open](https://www.gconnect.in/orders-in-brief/reservation/validity-period-obc-certificate.html) | gconnect.in | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0792 | Other RBI routes | title not captured; address reads "fresher hiring cyber security rebit mumbai to 1 years experience fd489a63 fa87 4a7d 8677 eeefec8ba6db" | [open](https://getmereferred.com/job-listing/fresher-hiring-cyber-security-rebit-mumbai-to-1-years-experience-fd489a63-fa87-4a7d-8677-eeefec8ba6db) | getmereferred.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0793 | GIC Re notice 04-Dec-2024 (mirror) | GIC Re notice 04-Dec-2024 (mirror) | [open](https://www.speedjob.in/wp-content/uploads/2024/12/GIC-Assistant-Manager-Recruitment-2024-Notification.pdf) | GIC Re via SpeedJob | 2024-12-04 | 2024-25 | 2026-12-23 | REPORTED-T3 | - |
| 0794 | OBC-NCL and the creamy-layer test | title not captured; address reads "obc non creamy layer income limit rajya" | [open](https://www.govtemployeeshub.com/2026/02/obc-non-creamy-layer-income-limit-rajya.html) | govtemployeeshub.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0795 | Claimed 2026 GIC Re cycle | Claimed 2026 GIC Re cycle | [open](https://govtexampath.com/exams/6a2bf24cdb8ea9452f0d11f0) | GovtExamPath | 2026 | 2026 | 2026-12-23 | CONFLICT | appears to recycle 2023 data |
| 0796 | PNB 2026: 30 non-IT engineers | PNB 2026 - title not captured; address reads "pnb so recruitment 2026" | [open](https://govtjobsalert.in/pnb-so-recruitment-2026/) | GovtJobsAlert | 2026-04 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0797 | Other RBI routes | title not captured; address reads "rbi je recruitment 2026" | [open](https://govtjobsalert.in/rbi-je-recruitment-2026/) | govtjobsalert.in | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0798 | Pay scales, DA and allowances now in force: Bipartite Settlement and 10th Joint Note | copy of the letter | [open](https://groups.google.com/g/bankpensioner/c/Nvmlvm6a7OA) | groups.google.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0799 | CSA history: vacancies, applicants, dates, cut-offs: Dates by cycle | title not captured; address reads "ibps clerk detailed exam analysis" | [open](https://www.ibpsguide.com/ibps-clerk-detailed-exam-analysis/) | ibpsguide.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0800 | XII, XV and XVI cut-offs | IBPS SO Cut Off 2026 | [open](https://ifasonline.com/ibps/ibps-so-cutoff/6ab3c1de3b508875e5d93c25/6ab3c6373b508875e5d94198/6ab3c2cc3b508875e5d93ddd) | IFAS | - | 2022-2026 | 2026-12-23 | REPORTED-T3 | - |
| 0801 | Clerk to officer | Promotion guide | [open](https://iibf.store/blog/promotion-process-in-public-sector-banks) | iibf.store | 2026 | - | 2026-12-23 | REPORTED-T3 | J77 (IDs as in jobs_careers.md) |
| 0802 | Other RBI routes | title not captured; address reads "RBI Lateral Recruitment" | [open](https://www.indgovtjobs.in/2025/12/RBI-Lateral-Recruitment.html) | indgovtjobs.in | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0803 | XIV prelims cut-off | IBPS SO 2024 prelims scorecard out | [open](https://www.indiatvnews.com/jobs/news/ibps-so-2024-prelims-scorecard-out-here-s-direct-link-cut-off-marks-and-main-exam-dates-2024-12-11-965742) | India TV | 2024-12-11 | 2024 | 2026-12-23 | REPORTED-T3 | EWS 16.77 against 16.75 |
| 0804 | Strike deferred | Strike report | [open](https://indianpsu.com/bank-unions-defer-strike-iba-five-day-banking-week-pli/) | Indian PSU | 2026-09 | - | 2026-12-23 | REPORTED-T3 | - |
| 0805 | Certificate: format, issuing office in Gujarat, validity | title not captured; address reads "non creamy layer certificate gujarat online guide" | [open](https://infohubgujarat.in/article/non-creamy-layer-certificate-gujarat-online-guide) | infohubgujarat.in | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0806 | IT Officer work and postings | Job profile blog | [open](https://interviewlab.in/blog/ibps-so-it-officer-job-profile-salary-posting) | InterviewLab | - | - | 2026-12-23 | ANECDOTAL-T4 | J37, J38 (IDs as in jobs_careers.md) |
| 0807 | General banking for IT officers | Union Bank SO guide | [open](https://invictaa.com/exams/updates/post/union-bank-so-salary/) | Invicta | 2025 | - | 2026-12-23 | REPORTED-T3 | J36 (IDs as in jobs_careers.md) |
| 0808 | PO history: vacancies, applicants, dates, cut-offs: Vacancies in the document opened | Jaro table | [open](https://www.jaroeducation.com/blog/ibps-po-exam) | jaroeducation.com | - | XII | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0809 | Other RBI routes | title not captured; address reads "reserve bank information technology private limited rebit careers jobs 337389" | [open](https://www.jobaaj.com/jobs/reserve-bank-information-technology-private-limited-rebit-careers-jobs-337389) | jobaaj.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0810 | Claimed LIC AAO 2026 Generalist and IT notice | Claimed LIC AAO 2026 Generalist and IT notice | [open](https://jobdeva.in/pages/job.php?id=38) | JobDeva | 2026 | 2026 | 2026-12-23 | CONFLICT | unsupported by LIC site |
| 0811 | Indian Bank 14 contractual IT/AI posts, closed 1 Dec | Indian Bank 14 contractual IT/AI posts | [open](https://jobsarkariupdate.in/offline-form/indian-bank-specialist-officer-recruitment-2026/) | JobSarkariUpdate | 2026-11 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0812 | Officer Scale II (Manager): General Banking Officer and Specialists, including IT: Cutoffs | title not captured; address reads "ibps rrb po cut off 2025 26" | [open](https://www.karmasandhan.com/ibps-rrb-po-cut-off-2025-26/) | karmasandhan.com | - | XIV | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0813 | 2024 PK counts | IBPS SO Exam Analysis | [open](https://www.kopykitab.com/blog/ibps-so-exam-analysis/) | Kopykitab | - | 2024 | 2026-12-23 | RECONSTRUCTED | - |
| 0814 | Comparable gross and in-hand at joining: Assumptions, the same for every post | title not captured; address reads "professional tax slab" | [open](https://kredily.com/professional-tax-slab/) | kredily.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0815 | Comparable gross and in-hand at joining: Assumptions, the same for every post | title not captured; address reads "income tax slabs" | [open](https://kyatax.com/income-tax-slabs.html) | kyatax.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0816 | Progression at joining, 5, 10 and 15 years | 2010 rules | [open](https://www.legitquest.com/act/regional-rural-banks-appointment-and-promotion-of-officers-and-employees-rules-2010/9DD5) | legitquest.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0817 | UIIC 2024: 200 posts, disciplines | UIIC 2024 | [open](https://www.marugujarat.in/2024/10/uiic-ao-recruitment-2024-notification/) | MaruGujarat | 2024-10 | 2024-25 | 2026-12-23 | REPORTED-T3 | - |
| 0818 | SEBI protest | Protest report | [open](https://www.moneylife.in/article/sebi-employees-protest-outside-hq-in-mumbai-seek-resignation-of-madhabi-puri-buch/75088.html) | Moneylife | 2024-09 | - | 2026-12-23 | REPORTED-T3 | J52 (IDs as in jobs_careers.md) |
| 0819 | What official notices say about starting pay | salary page | [open](https://myinhand.in/govt/rbi-assistant-salary/) | myinhand.in | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0820 | Five-day week elsewhere | Union press release | [open](https://uniglobalunion.org/wp-content/uploads/NCBE-PRESS-RELEASE-ALL-INDIA-BANK-STRIKE-27.01.2026.pdf) | NCBE | 2026-01 | - | 2026-12-23 | REPORTED-T3 | - |
| 0821 | RBI promotion policy | Promotion report | [open](https://www.newsdrum.in/business/rbi-officers-seek-governors-intervention-to-correct-promotion-policy-11816189) | NewsDrum | 2026-05 | - | 2026-12-23 | REPORTED-T3 | policy date |
| 0822 | DDM coordination | Consultant notice | [open](https://ngobox.org/job-detail_District-Development-Consultant-%28DDC%29--NABARD-Consultancy-Services-%28NABCONS%29_100002) | NGOBOX | 2025-03 | - | 2026-12-23 | REPORTED-T3 | consultant post |
| 0823 | Total hours | title not captured; address reads "indian bank po" | [open](https://nishanteacademy.in/indian-bank-po//) | Nishant eAcademy | - | - | 2026-12-23 | ANECDOTAL-T4 | - |
| 0824 | PO history: vacancies, applicants, dates, cut-offs: Dates by cycle | title not captured; address reads "MT XIII 2023 Final Result Released" | [open](https://www.notopedia.com/board-details/33316/1/IBPS-CRP-PO/-MT-XIII-2023-Final-Result-Released) | notopedia.com | - | XIII | 2026-12-23 | REPORTED-T3 | - |
| 0825 | EXIM final-year candidates allowed | EXIM final-year candidates allowed | [open](https://nyticx.com/government-jobs/management-trainee-digital-technology-recruitment-2026-exim-bank/) | Nyticx | 2026-11 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0826 | Other specialist duties | Role article | [open](https://www.pagalguy.com/articles/role-of-specialist-officers-in-banks-9771) | PagalGuy | - | - | 2026-12-23 | REPORTED-T3 | older |
| 0827 | Grade B (Direct Recruit) - General | title not captured; address reads "rbi grade b phase 2 esi finance management english strategy" | [open](https://pareeksha.in/blog/rbi-grade-b-phase-2-esi-finance-management-english-strategy) | pareeksha.in | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0828 | Claimed 75-post 2026 cycle | Claimed 75-post 2026 cycle | [open](https://pmcare.org/jobs/ecgc-po-2026) | pmcare.org | 2026 | 2026 | 2026-12-23 | CONFLICT | another site says 40 |
| 0829 | IPPB 2024 Specialist Officers, Assistant Manager IT | IPPB 2024 Specialist Officers | [open](https://dopfinacle.blogspot.com/2025/02/ippb-recruitment-notification-2024.html) | PO Tools blog | 2025-02 | 2024-25 | 2026-12-23 | REPORTED-T3 | total 65 v 68 |
| 0830 | Certificate: format, issuing office in Gujarat, validity | Digital Gujarat Scholarships guide, unofficial | [open](https://portal.digitalgujaratscholarships.com/sebc-certificate/) | portal.digitalgujaratscholarships.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0831 | Total hours | title not captured; address reads "ibps po 3 months strategy" | [open](https://prepgrind.com/blog/ibps-po-3-months-strategy) | prepgrind.com | - | - | 2026-12-23 | ANECDOTAL-T4 | Untraceable IBPS claim |
| 0832 | Document verification, later verification and rejection | title not captured; address reads "delhi high court obc certificates rejected" | [open](https://rawlaw.in/delhi-high-court-obc-certificates-rejected/) | rawlaw.in | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0833 | PO history: vacancies, applicants, dates, cut-offs: Vacancies in the document opened | title not captured; address reads "ibps crp po mt xiv recruitment 2024" | [open](https://recruitmentofficer.in/ibps-crp-po-mt-xiv-recruitment-2024/) | recruitmentofficer.in | - | XIV | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0834 | Comparable gross and in-hand at joining: Assumptions, the same for every post | title not captured; address reads "professional tax slab rates in india" | [open](https://www.registerkaro.in/post/professional-tax-slab-rates-in-india) | registerkaro.in | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0835 | SBI Probationary Officer (PO): Cutoffs | Republic World, at result time | [open](https://www.republicworld.com/education/exam-results/sbi-po-prelims-result-2023-declared-check-direct-link-for-scorecard-cut-off-marks-here.news) | republicworld.com | - | 2023-24 | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0836 | PO history: vacancies, applicants, dates, cut-offs: Vacancies in the document opened | title not captured; address reads "IBPS PO 15 XV 2025" | [open](https://www.resultbharat.com/IBPS-PO-15-XV_2025.html) | resultbharat.com | - | XV | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0837 | Grade B (Direct Recruit) - General | Amar Ujala for the 2021 final | [open](https://results.amarujala.com/results-alert/rbi-grade-b-final-result-2021-declared-rbi-org-in-check-direct-link) | results.amarujala.com | - | PY 2021 | 2026-12-23 | REPORTED-T3 | - |
| 0838 | NaBFID 2024 Analyst, IT qualification | NaBFID 2024 Analyst | [open](https://education.sakshi.com/en/other-all-govt-jobs/education-news/nabfid-officer-analyst-grade-recruitment-2024-160174) | Sakshi Education | 2024-07 | 2024 | 2026-12-23 | REPORTED-T3 | - |
| 0839 | Pay scales, DA and allowances now in force: Cited findings: regulator scales (basic pay only) | listing - title not captured; address reads "rbi assistant 2026" | [open](https://www.sarkaridarapan.com/sarkari-naukri/rbi-assistant-2026) | sarkaridarapan.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0840 | Vacancy split, fee | title not captured; address reads "nabard grade a recruitment 2026 27" | [open](https://sarkariguidejob.com/job/nabard-grade-a-recruitment-2026-27/) | sarkariguidejob.com | 2026-12 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0841 | BoM 2025 specialist IT posts | BoM 2025 specialist IT posts | [open](https://www.sarkarinaukriblog.com/2025/09/bank-of-maharashtra-specialist-officer.html) | SarkariNaukriBlog | 2025-09 | 2025-26 | 2026-12-23 | REPORTED-T3 | - |
| 0842 | Other RBI routes | title not captured; address reads "rbi lateral vacancy specialists" | [open](https://www.sarkarinaukriblog.com/2025/12/rbi-lateral-vacancy-specialists.html) | sarkarinaukriblog.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0843 | Retirement, medical, leave, housing, loans | SBI Officers' Association, Chennai - title not captured; address reads "SERVICE CONDITIONS OF SBI OFFICERS" | [open](https://sbioacc.com/Old/downloads/27THGB/SERVICE%20CONDITIONS%20OF%20SBI%20OFFICERS.pdf) | SBI Officers' Association, Chennai | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0844 | OBC-NCL and the creamy-layer test | title not captured; address reads "obc creamy layer sc criteria 1993 om upsc cse 2025" | [open](https://www.scconline.com/blog/post/2026/11/07/obc-creamy-layer-sc-criteria-1993-om-upsc-cse-2025/) | SCC Online | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0845 | OBC-NCL and the creamy-layer test | Supreme Court Observer | [open](https://www.scobserver.in/supreme-court-observer-law-reports-scolr/union-of-india-v-rohith-nathan19454/) | scobserver.in | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0846 | UIIC 2026: two disciplines only | UIIC 2026 | [open](https://scoreclever.com/blog/exam-notifications/banking/uiic-ao-notification-2026) | Scoreclever | 2026-09 | 2026-27 | 2026-12-23 | REPORTED-T3 | other sites say "Specialist" |
| 0847 | Scale I basic pay | RRB salary page | [open](https://scoreclever.com/blog/exam-guides/banking/ibps-rrb-salary) | scoreclever.com | 2026 | 2026 | 2026-12-23 | REPORTED-T3 | In-hand claims conflict |
| 0848 | NaBFID 2024: 37 posts | NaBFID 2024 | [open](https://scroll.in/announcements/1070492/nabfid-recruitment-2024-apply-for-37-officer-posts-till-july-30-at-nabfid-org) | Scroll | 2024-07 | 2024 | 2026-12-23 | REPORTED-T3 | - |
| 0849 | NABARD Grade A: history and cut-offs | title not captured; address reads "scroll in" | [open](https://scroll.in/announcements/892321/scroll_in) | scroll.in | - | 2018 | 2026-12-23 | REPORTED-T3 | - |
| 0850 | Certificate: format, issuing office in Gujarat, validity | title not captured; address reads "circular of non creamy layer" | [open](https://www.shikshanjagat.in/2015/06/circular-of-non-creamy-layer.html) | shikshanjagat.in | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0851 | RRB loans and staffing | RRB guide | [open](https://www.skillupbihar.in/guides/ibps-rrb-salary-2026-po-office-assistant-gramin-bank-in-hand) | SkillUp Bihar | 2026 | 2026 | 2026-12-23 | REPORTED-T3 | - |
| 0852 | DDM duties | Roles page | [open](https://splessons.com/lesson/nabard-grade-b-roles-and-responsibilities/) | SPLessons | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0853 | Learning research | Barbieri 2023 | [open](https://link.springer.com/content/pdf/10.1007/s10648-023-09745-1.pdf) | Springer | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0854 | NABARD Grade B, Manager | title not captured; address reads "nabard grade b notification" | [open](https://www.sreedharscce.com/blogs/nabard-grade-b-notification/) | sreedharscce.com | - | 2019 | 2026-12-23 | REPORTED-T3 | - |
| 0855 | Grade B (Direct Recruit) - DEPR and DSIM | title not captured; address reads "dsim" | [open](https://statchakravyuh.com/rbi-grade-b/dsim/) | statchakravyuh.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0856 | NICL vacancies by year | NICL vacancies by year | [open](https://www.taiyarho.in/exams/nicl-ao/) | TaiyarHo | 2026 | 2017-2026 | 2026-12-23 | REPORTED-T3 | 274 shown for both 2023 and 2024 |
| 0857 | Document verification, later verification and rejection | title not captured; address reads "requirement of submission of obc certificate in prescribed format is mandatory sc" | [open](https://www.taxmann.com/post/blog/requirement-of-submission-of-obc-certificate-in-prescribed-format-is-mandatory-sc) | taxmann.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0858 | Pay scales, DA and allowances now in force: Cited findings: DA | title not captured; address reads "iba issued dearness allowance for bank employees under the 9th joint n" | [open](https://teamleaseregtech.com/updates/article/60961/iba-issued-dearness-allowance-for-bank-employees-under-the-9th-joint-n) | teamleaseregtech.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0859 | NICL pattern | NICL pattern | [open](https://testkart.in/exams/nicl-ao/exam-pattern) | TestKart | 2026 | 2026-27 | 2026-12-23 | REPORTED-T3 | - |
| 0860 | NABARD Grade B, Manager | title not captured; address reads "nabard grade b" | [open](https://testkart.in/exams/nabard-grade-b) | testkart.in | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0861 | PO history: vacancies, applicants, dates, cut-offs: Overall cut-offs | title not captured; address reads "ibps po previous year cut off prelims mains final category wise cutoff" | [open](https://testnut.in/blogs/ibps-po-previous-year-cut-off-prelims-mains-final-category-wise-cutoff) | testnut.in | - | XI; XII; XIII; XIV | 2026-12-23 | REPORTED-T3 | - |
| 0862 | RBI promotion figures | Promotion report | [open](https://www.thepeoplesboard.com/news/restore-fair-progression-rbi-officers-push-back-on-promotion-policy/) | The People's Board | 2026 | - | 2026-12-23 | REPORTED-T3 | - |
| 0863 | OBC-NCL and the creamy-layer test | title not captured; address reads "mah cabinets obc panel for raising non creamy layer income limit to rs 15 lakh" | [open](https://www.thehitavada.com//Encyc/2026/5/20/mah-cabinets-obc-panel-for-raising-non-creamy-layer-income-limit-to-rs-15-lakh.html) | thehitavada.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0864 | OBC-NCL and the creamy-layer test | title not captured; address reads "obc creamy layer salary supreme court" | [open](https://theprint.in/opinion/obc-creamy-layer-salary-supreme-court/3101409/) | theprint.in | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0865 | Officer Scale II (Manager): General Banking Officer and Specialists, including IT: Cutoffs | title not captured; address reads "rrb so it" | [open](https://thevictorykey.com/rrb-so-it) | thevictorykey.com | - | XIV; XIII; XII | 2026-12-23 | REPORTED-T3 | Holds one side of a recorded conflict |
| 0866 | PO history: vacancies, applicants, dates, cut-offs: Vacancies in the document opened | title not captured; address reads "page.php" | [open](https://time4education.com/local/articlecms/page.php?id=6652) | time4education.com | - | XI | 2026-12-23 | REPORTED-T3 | - |
| 0867 | NHB Assistant Manager eligibility | NHB Assistant Manager eligibility | [open](https://toppersexam.com/BANKING-EXAMS/NHB-ASSISTANT-MANAGER/exam-info_2410.html) | Toppersexam | - | 2024-25 | 2026-12-23 | REPORTED-T3 | - |
| 0868 | Total hours | report hosted by UCL | [open](https://discovery.ucl.ac.uk/1566145/1/Swain_et_al%2C_issues_involved_around_assessment%2C_16.pdf) | UCL | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0869 | New DDM offices | News item | [open](https://udalgurilive.com/?p=1722) | Udalguri Live | 2025-05 | - | 2026-12-23 | REPORTED-T3 | - |
| 0870 | Linguistic region, June deadline | Transfer policy report | [open](https://upstox.com/news/business-news/latest-updates/banks-told-to-update-transfer-policy-prioritise-women-employees-avoid-mid-year-disruptions/article-131428/) | Upstox | 2024-11 | - | 2026-12-23 | REPORTED-T3 | - |
| 0871 | OBC-NCL and the creamy-layer test | Vajiram & Ravi | [open](https://vajiramandravi.com/current-affairs/obc-creamy-layer-criteria-sc-clarifies-its-earlier-verdict/) | vajiramandravi.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0872 | Grade B (Direct Recruit) - DEPR and DSIM | title not captured; address reads "rbi grade b recruitment 2026 notification" | [open](https://verandarace.com/blog/rbi-grade-b-recruitment-2026-notification) | verandarace.com | - | - | 2026-12-23 | REPORTED-T3 | - |
| 0873 | Learning research | Adesope 2017 | [open](https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/) | Washington State University | - | - | 2026-12-23 | REPORTED-T3 | Yes: 0.23 against 0.70 |
| 0874 | 2026 applicants | RTI summary video | [open](https://www.youtube.com/watch?v=X_MDSO9troI) | youtube.com | - | 2026 | 2026-12-23 | REPORTED-T3 | 1,14,260 vs 62,000 |
