---
title: "Master research summary: Indian banking and financial-sector examinations"
last_verified: 2026-12-23
recruitment_cycles_covered: "2015 to 2026-27, with 2027 dates where announced"
stability_class: "Mixed: A for methods and pay-scale history, B for anything tied to a recruitment cycle, C for pay, tax, reservation and posting policy"
next_review_trigger: "2026-12-24 18:00 (RBI Grade A closes); 2026-12-29 (OICL full notice); 2027-01-11 (NABARD Grade A closes); any change to a source document or dataset"
---

# Master research summary

**This file condenses the 23 reports, 12 research notes and 11 datasets of this repository into one reference.** Read it to understand the whole project. Go to the linked report before acting on a single figure, because the reports carry the exact wording, the conflicts and a link beside each claim. It adds no new research: every fact comes from the repository as verified on 2026-12-23. It was compiled on 2026-12-24.

**The five things to know first**

1. No exam can be called open or closed to this candidate yet. Date of birth, percentage, degree completion date and OBC certificate status are all unknown (section A.3).
2. The degree subject itself is not a barrier in any of the five priority exams: SBI PO, IBPS PO, IBPS SO IT Officer, IBPS RRB Officer Scale I and SEBI Grade A IT (section C).
3. Facts for SBI, IBPS, SEBI and SIDBI were mostly read in official documents. Facts for RBI, NABARD, the insurers and the smaller regulators were not, and are secondary (section J).
4. Every in-hand salary here is this project's own estimate, not an official figure (section D).
5. All 2027 dates marked PROJECTION simply repeat the 2026 calendar. They are not announced (section G).

## How to read this file

| Label | Short form in tables | Meaning |
|---|---|---|
| VERIFIED-OFFICIAL | VO | The official document was opened and read |
| REPORTED-T3 | T3 | Exam, finance or news site, **or an official page seen only as a search extract** (marked †) |
| ANECDOTAL-T4 | T4 | Forum post, review, union or personal account |
| RECONSTRUCTED | REC | Built from candidates' recall of papers |
| INFERRED | INF | This project's reasoning or arithmetic |
| PROJECTION | PROJ | A forecast |
| CONFLICT | CONFLICT | Sources disagree; both values are kept and never averaged |
| NOT-FOUND | NF | Searched for and missing |

- **Stability:** A is stable, B changes with each recruitment cycle, C changes with policy. Vacancies, dates, cutoffs, fees, age reference dates and exam patterns are B. Pay, DA, tax, OBC rules and transfer rules are C. Degree-to-post logic, arithmetic and learning order are A.
- **Source IDs** such as SRC-0027 are keys in [data/sources.csv](data/sources.csv) and [SOURCE_REGISTER.md](SOURCE_REGISTER.md). The main official addresses are in section K.5.
- **Money terms are never mixed:** basic, gross monthly, deductions, in-hand and CTC are five different things.
- **OBC** always means OBC non-creamy layer (NCL) on the Central List. UR means unreserved.
- **A cutoff pair** such as 66.25/66.00 is UR/OBC.

| Section | Content |
|---|---|
| [A](#a-project-overview) | Purpose, profile, method |
| [B](#b-complete-examination-ecosystem) | Every organisation and exam |
| [C](#c-personal-examination-opportunities) | The five priority exams in depth |
| [D](#d-salary-and-career-comparison) | Pay and progression |
| [E](#e-unified-syllabus) | Subject, topic, subtopic |
| [F](#f-learning-difficulty-and-preparation) | Difficulty, hours, scenarios |
| [G](#g-recruitment-and-history) | Vacancies, cutoffs, dates |
| [H](#h-obc-reservation) | Central OBC rules and Gujarat |
| [I](#i-actual-job-and-lifestyle-comparison) | What the jobs are like |
| [J](#j-research-gaps-and-limitations) | What is weak or missing |
| [K](#k-data-and-repository-structure) | Files, datasets, how to use them |
| [L](#l-key-findings) | Findings, recommendations, projections |

# A. Project overview

## A.1 Purpose and scope

The project is the research base for an **examination intelligence platform** covering recruitment to Indian public banks, financial regulators, development banks and public insurers. Phase 1 was research only: no website, interface or application code exists. The outputs are meant to feed product architecture, personalised career analysis, curriculum design and a website.

- **In scope:** entry-level and near-entry posts at SBI, the 11 banks that recruit through IBPS, Regional Rural Banks (RRBs), RBI, SEBI, NABARD, SIDBI, public insurers, smaller regulators, development finance institutions, and direct IT hiring by public banks.
- **Out of scope:** private banks. Some public bodies were seen but not researched (section J.4).
- **Size:** 87 exam records covering 84 posts or streams, 874 sources, 11 datasets with 5,115 rows.

## A.2 Method and standards

- **Source hierarchy:** T1 official notifications, handouts, results and circulars; T2 government portals, gazettes and courts; T3 exam, finance and news sites; T4 forums, reviews and union statements.
- **Label rule:** a search snippet is never VERIFIED-OFFICIAL, even when it quotes an official page. A value built from several sources takes the lowest label among them.
- **Conflict rule:** keep both values, say which is preferred and why, and never average them.
- **Eligibility rule:** a verdict uses one of four forms: "Criteria met on stated facts", "Conditional on: ...", "Not met" or "Ambiguous: ...". A flat "eligible" is not allowed.
- **Checking:** 187 facts were compared with official PDFs on 2026-12-24 and no wrong value was found. The check did not cover RBI, NABARD, coaching-site cutoffs, the DA rate, tax rules or SEBI vacancies for 2015 to 2017.
- **Completeness scores** (0 to 100) measure how much evidence was found for an exam. They do not measure confidence in it. Weights: basic facts 10, eligibility 20, structure 15, syllabus 15, salary 10, cutoffs 15, dates 15.

## A.3 Candidate profile

Only four facts are known. **Do not extend them.**

| Known | Value |
|---|---|
| Class 12 | Physics, Chemistry, Mathematics |
| Degree | B.E. in Information Technology |
| Category | OBC |
| State | Gujarat, India |

| UNKNOWN field | Why it matters |
|---|---|
| Date of birth | Every exam has an age window tied to its own reference date |
| Degree completion status and result date | Most notices need the result by a fixed date |
| Degree percentage or CGPA, and the university's conversion rule | 60% needed for RBI Grade B, NABARD Grade A, SIDBI and most insurers; 55% for RBI Grade A; 50% for RBI Assistant and RRB Scale II |
| University recognition | Required everywhere |
| Whether the caste is on the **Central** OBC list | The Gujarat SEBC list alone is not enough |
| Creamy-layer status | A creamy-layer candidate applies as General |
| Certificate held, its format and date | Each notice sets its own window |
| Class 10 and 12 marks and languages studied | Local-language test exemptions |
| Work experience | Decides SIDBI, RRB Scale II IT, SEBI's Young Professional Programme and direct bank IT drives |
| Gender, disability or ex-serviceman status | Other relaxations and fees |

*Trace:* [MASTER_INDEX.md](MASTER_INDEX.md), [DATA_VERIFICATION_AND_UPDATE_POLICY.md](DATA_VERIFICATION_AND_UPDATE_POLICY.md), [ELIGIBILITY_MASTER_DATABASE.md](ELIGIBILITY_MASTER_DATABASE.md), and the [research standard](../../research_notes/Indian%20banking%20exam%20intelligence/00_RESEARCH_STANDARD.md). The profile file itself is local and is not in the repository.

# B. Complete examination ecosystem

**All 87 records in [data/exams.csv](data/exams.csv) appear below, with their `exam_id`.** "Base facts" in a verdict means: degree completed with the result by the notice's date, recognised university, date of birth inside the age window, and, for any OBC benefit, a Central List caste, non-creamy-layer status and a certificate in the notice's window. Verdicts are INFERRED for a B.E. in IT with no work experience.

Class totals: 35 regular, 26 occasional, 13 specialist, 8 contractual, 2 discontinued or changed. "Evidence" gives the main label and the completeness score.

## B.1 State Bank of India

| Exam and post (`exam_id`) | Class | Education | Age | Selection | Pay | Verdict | Evidence |
|---|---|---|---|---|---|---|---|
| Probationary Officer (`SBI_PO`) | Regular | Any degree, no minimum % | 21-30 | Prelims, Mains, group exercise and interview | Basic ₹48,480 + 4 increments; CTC ₹21.97 lakh | Conditional on: base facts | VO, 79 |
| Junior Associate, clerk (`SBI_JA`) | Regular | Any degree | 20-28 | Prelims, Mains, language test | Basic ₹26,730; gross about ₹46,000 | Conditional on: base facts, local language | VO, 75 |
| Assistant Manager (System) (`SBI_SCO_AM_SYSTEM`) | Occasional; last 2024-25 | B.E. in CS, IT or Electronics with 50% | 21-30 | IT test 70, interaction 30 | Basic ₹48,480 (Scale I) | Conditional on: base facts, 50%, a new notice | VO, 75 |
| Other specialist IT posts (`SBI_SCO_IT_EXPERIENCED`) | Specialist, several notices a year | Engineering or MCA, usually 60% | By post | Shortlist and interaction | By post | Not met without 1 to 18 years' experience | VO, 79 |
| Circle Based Officer (`SBI_CBO`) | Regular | Any degree | 21-30 | Test 75, interview 25 | Basic ₹48,480 + 2 increments | Not met without 2 years as a bank officer | VO, 69 |
| Apprentice (`SBI_APPRENTICE`) | Occasional | Any degree | 20-28 | Online test, language test | Stipend ₹15,000 | Conditional on: base facts, under 1 year's work; training, not employment | VO, 74 |
| Customer Relationship Executive (`SBI_CRE`) | Contractual | Graduate | 20-35 | Shortlist, interaction | ₹4.00 lakh + ₹0.77 lakh a year + performance pay | Conditional on: driving licence, base facts | VO, 82 |
| Law, risk, trade finance, Hindi, fire (`SBI_SCO_OTHER`) | Specialist | Subject degree or certificate | By post | By notice | By post | Not met on a B.E. in IT alone | VO, not scored separately |

## B.2 IBPS common recruitment to 11 public sector banks

| Exam and post (`exam_id`) | Class | Education | Age | Selection | Pay | Verdict | Evidence |
|---|---|---|---|---|---|---|---|
| Probationary Officer (`IBPS_PO`) | Regular, yearly | Any degree, no minimum % | 20-30 | Prelims, Main, interview 80:20 | Basic ₹48,480 | Conditional on: base facts | VO, 76 |
| Customer Service Associate, clerk (`IBPS_CSA`) | Regular, yearly | Any degree, computer literacy | 20-28 | Prelims, Main, language test | Basic ₹24,050 | Conditional on: base facts, Gujarati for Gujarat | VO, 73 |
| Specialist Officer, IT (`IBPS_SO_IT`) | Regular, yearly | Four-year B.E. in IT, CS or Electronics group | 20-30 | Prelims, Mains, interview 80:20 | Basic ₹48,480 | Conditional on: base facts | VO, 73 |
| Specialist: Agriculture (`IBPS_SO_AFO`), Hindi (`IBPS_SO_RAJBHASHA`), Law (`IBPS_SO_LAW`) | Regular, yearly | Matching subject degree | 20-30 | As above | Basic ₹48,480 | Not met | VO, 65 |
| Specialist: HR (`IBPS_SO_HR`), Marketing (`IBPS_SO_MARKETING`) | Regular, yearly | Graduate + 2-year full-time PG | 20-30 | As above | Basic ₹48,480 | Not met on a B.E. alone | VO, 65 |

## B.3 Regional Rural Banks through IBPS

| Exam and post (`exam_id`) | Class | Education | Age | Selection | Pay | Verdict | Evidence |
|---|---|---|---|---|---|---|---|
| Officer Scale I (`RRB_SCALE1`) | Regular, yearly | Any degree; IT is a named preference | 18-30 | Prelims, Mains, interview 80:20 | Basic ₹48,480 (T3 for RRBs) | Conditional on: base facts | VO, 74 |
| Office Assistant (`RRB_OA`) | Regular, yearly | Any degree | 18-28 | Prelims, Mains | Basic ₹24,050 (T3) | Conditional on: base facts | VO, 64 |
| Scale II IT (`RRB_SCALE2_IT`) | Regular, yearly | IT/CS/Electronics degree, 50% | 21-32 | One exam, interview 80:20 | Basic ₹64,820 (T3) | Not met without 1 year's relevant experience | VO, 60 |
| Scale II General Banking (`RRB_SCALE2_GBO`) | Regular, yearly | Any degree, 50% | 21-32 | As above | Same scale | Not met without 2 years as an officer | VO, 60 |
| Scale II CA (`RRB_SCALE2_CA`), Law (`RRB_SCALE2_LAW`), Treasury (`RRB_SCALE2_TREASURY`), Marketing (`RRB_SCALE2_MARKETING`), Agriculture (`RRB_SCALE2_AGRI`) | Regular, yearly | CA, LLB, CA or MBA Finance, MBA Marketing, agriculture group | 21-32 | As above | Same scale | Not met | VO, 60 |
| Scale III Senior Manager (`RRB_SCALE3`) | Regular, yearly | Any degree, 50% | 21-40 | As above | Basic ₹85,920 (T3) | Not met without 5 years as an officer | VO, 60 |

## B.4 Reserve Bank of India (all REPORTED-T3)

| Exam and post (`exam_id`) | Class | Education | Age | Selection | Pay | Verdict | Evidence |
|---|---|---|---|---|---|---|---|
| Grade B General (`RBI_GRADE_B_GENERAL`) | Regular, about yearly | Any degree, 60% | 21-30 | Phase I, Phase II 300, interview 75 | Basic ₹78,450; gross about ₹1,54,936 without HRA | Conditional on: base facts, 60% | T3, 43 |
| Grade B Economic Research, DEPR (`RBI_GRADE_B_DEPR`) | Regular, with General | Economics or Finance master's, 55% | 21-30 | Out of 475 | Same scale | Not met | T3, 35 |
| Grade B Statistics, DSIM (`RBI_GRADE_B_DSIM`) | Regular, with General | Includes a four-year bachelor's with 60% in Informatics, Data Science, AI "or a related branch" | 21-30 | Out of 375 | Same scale | Ambiguous: no text says whether IT is "related" | T3, 35 |
| Grade A General (`RBI_GRADE_A_GENERAL`) | Occasional; first held 2026 | Any degree, 55% | 21-28 | One-day exam 200, interaction 40 | Basic ₹62,500; gross about ₹1,33,730 without HRA | Conditional on: base facts, 55%; closes 2026-12-24 18:00 | T3, 43 |
| Assistant (`RBI_ASSISTANT`) | Occasional | Any degree, 50% | 20-28 | Prelims, Main, language test | Basic ₹29,000 | Conditional on: base facts, 50%, local language, a new notice | T3, 36 |
| Lateral experts (`RBI_LATERAL`) | Contractual | IT degree for several posts | 25-40 | Disputed | ₹3.1 to 4.1 lakh a month, basis unclear | Not met without 4 to 7 years' experience | T3, 28 |
| Young Professionals (`RBI_YP`) | Contractual | By work area | 21-30 | NF | ₹1.5 lakh a month | Ambiguous: annex not seen; closed 2026-07-06 | T3, 28 |
| Junior Engineer (`RBI_JE`) | Specialist | Civil or Electrical | NF | Exam, language test | Basis unclear | Not met | T3, 35 |
| Legal, Technical, Rajbhasha, Security officers (`RBI_NON_CSG`) | Specialist | Specialist titles | NF | One exam | NF | Not met, judging by the titles | T3, 13 |

ReBIT, RBI's IT subsidiary, hires directly on a rolling basis and has no `exam_id`. Office Attendant and site-engineer notices were seen but not researched.

## B.5 NABARD (all REPORTED-T3) and SIDBI (VERIFIED-OFFICIAL)

| Exam and post (`exam_id`) | Class | Education | Age | Selection | Pay | Verdict | Evidence |
|---|---|---|---|---|---|---|---|
| NABARD Grade A, umbrella record (`NABARD_GRADE_A`) | Regular, yearly | By discipline | 21-30 | Phase I, Phase II 200, interview 50 | Basic ₹62,500; gross CONFLICT | See the two rows below | T3, 44 |
| NABARD Grade A Computer/IT (`NABARD_GRADE_A_IT`) | Regular | Four-year IT-group degree, 60% | 21-30 | As above | As above | Conditional on: base facts, 60%, result by 2026-12-01 | T3, 44 |
| NABARD Grade A General (`NABARD_GRADE_A_GENERAL`) | Regular | Any degree, 60% | 21-30 | As above | As above | Conditional on: the same | T3, 44 |
| NABARD Grade B (`NABARD_GRADE_B`) | Dormant since 2021 | PG 60% + 3 years | NF | NF | NF | Not met | T3, 18 |
| NABARD Development Assistant (`NABARD_DA`) | Occasional: 2018, 2019, 2022, 2026 | Any degree, 50% | 21-35 | Prelims, Mains, language test | Basic ₹23,100 | Conditional on: base facts, 50%, a new notice | T3, 39 |
| NABARD contract specialists (`NABARD_CONTRACT`) | Contractual | By notice | NF | Interview | By notice | Conditional on: experience asked | T3, 29 |
| SIDBI Grade A, umbrella record (`SIDBI_GRADE_A`) | Regular since 2022 | By stream | 21-30 | Phase I and II in one sitting, interview 100 | Basic ₹62,500; gross about ₹1,20,000; CTC ₹30 to 34 lakh | See below | VO, 90 |
| SIDBI Grade A General (`SIDBI_GRADE_A_GENERAL`) | Regular | Engineering 60% | 21-30 | As above | As above | Not met without 2 years as officer or 3 as clerk | VO, 90 |
| SIDBI Grade A Systems/IT (`SIDBI_GRADE_A_IT`) | Specialist; new in 2026 | Any engineering 60% | 21-30 | As above | As above | Not met without 2 years as an IT officer at a listed employer type | VO, 90 |
| SIDBI Grade B (`SIDBI_GRADE_B`) | Regular | B.E. 60% for IT | 25-33 | As above | Basic ₹78,450; CTC ₹40 to 43 lakh | Not met without 5 years | VO, 83 |
| SIDBI contract specialists (`SIDBI_CONTRACT`) | Contractual | Engineering accepted in most | 35 to 55 maximum | Interview | CTC ₹18 to 70 lakh | Not met without 5 to 20 years | VO, 96 |

## B.6 SEBI (VERIFIED-OFFICIAL)

| Exam and post (`exam_id`) | Class | Education | Age | Selection | Pay | Verdict | Evidence |
|---|---|---|---|---|---|---|---|
| Grade A, umbrella record (`SEBI_GRADE_A`) | Regular, not annual | By stream | Up to 30 | Phase I, Phase II, interview | Basic ₹62,500; gross about ₹1,84,000 without a flat, including SEBI's pension contribution | See below | VO |
| Grade A Information Technology (`SEBI_GRADE_A_IT`) | Regular, not annual | Engineering in any branch, no minimum % | Up to 30 | As above | As above | Conditional on: base facts | VO, 98 |
| Grade A General (`SEBI_GRADE_A_GENERAL`) | Regular, not annual | B.E. is one listed route | Up to 30 | As above; commerce, finance, economics paper | As above | Conditional on: base facts | VO, 90 |
| Grade A Legal (`SEBI_GRADE_A_LEGAL`), Electrical (`SEBI_GRADE_A_ELECTRICAL`), Civil (`SEBI_GRADE_A_CIVIL`) | Regular, not annual | Law, Electrical, Civil | Up to 30 | As above | As above | Not met | VO, 90 |
| Grade A Research (`SEBI_GRADE_A_RESEARCH`), Official Language (`SEBI_GRADE_A_OL`) | Regular, not annual | Listed master's or PG diploma | Up to 30 | As above | As above | Not met on a B.E. alone | VO, 90 |
| Young Professional Programme (`SEBI_YPP`) | Contractual: 2022, 2024, 2026 | IT group B.E., 60% | Up to 30 | Screening, interview | Stipend ₹70,000 | Not met without 1 year in software or cyber security | VO, not scored separately |

## B.7 Public insurers and the reinsurer (REPORTED-T3)

| Exam and post (`exam_id`) | Class | Latest round | IT-related rule | Pay | Verdict | Score |
|---|---|---|---|---|---|---|
| OICL Administrative Officer (`OICL_AO`) | Occasional | 596 posts, opens 2026-12-29 (tentative) | Not published; IT existed in 2023-24, not in December 2025 | NF | Ambiguous: criteria unpublished | 18 |
| NICL Administrative Officer (`NICL_AO`) | Occasional | 2026-27: 321, IT 11 | IT/CS 60% (2024-25 text) | Basic ₹82,485; gross about ₹1,14,000 | Conditional on: base facts, 60%, next round | 34 |
| NIACL Administrative Officer (`NIACL_AO`) | Occasional | 2025: 550 (or 475), IT 25 | IT/CS 60% | Basic ₹50,925, older scale | Conditional on: the same | 46 |
| UIIC Administrative Officer (`UIIC_AO`) | Occasional | 2026: 225, no IT | Generalist 60% | Basic ₹82,485; gross about ₹1,10,000 | Conditional on: the same, Generalist | 35 |
| GIC Re Assistant Manager (`GICRE_AM`) | Occasional | December 2024: 110, IT 22 | IT/CS 60% | Basic ₹50,925, older scale | Conditional on: the same | 28 |
| LIC Assistant Administrative Officer (`LIC_AAO`) | Occasional | 2025: 350 Generalist, no IT | Any degree | Basic ₹88,635; about ₹1,26,000 | Conditional on: base facts, next round | 28 |
| ECGC Probationary Officer (`ECGC_PO`) | Occasional | 2025-26: 30 (OBC 10) | Any degree | Basic ₹88,635; bond of 3 months' salary | Conditional on: base facts, next round | 31 |
| Agriculture Insurance Co. trainee (`AIC_MT`) | Occasional | 2025: 55, IT 20 | IT/CS 60% | ₹60,000 in training | Conditional on: base facts, 60%, next round | 14 |

## B.8 Smaller regulators, development institutions and other banks (mostly REPORTED-T3)

| Exam and post (`exam_id`) | Class | Latest round | Key rule | Verdict | Score |
|---|---|---|---|---|---|
| IFSCA Grade A, GIFT City (`IFSCA_GRADE_A`) | Occasional | 2025: 20, IT 4 | IT/CS bachelor's; age to 30; basic ₹62,500 | Conditional on: base facts, next round | 46 |
| IRDAI Assistant Manager (`IRDAI_AM`) | Occasional | August 2024: 49, IT 5 | Engineering 60%; basic ₹44,500 then | Conditional on: base facts, 60%, next round | 31 |
| PFRDA Grade A (`PFRDA_GRADE_A`) | Occasional | 2026: 30, no IT stream; IT in 2025 | General takes a B.E.; basic ₹62,500 | Conditional on: base facts, the clause staying | 39 |
| NPS Trust (`NPS_TRUST_AM`) | Occasional | One undated notice, 12 posts | Any graduate | Conditional on: base facts, a new notice | 14 |
| IBBI Grade A (`IBBI_GRADE_A`) | Occasional | 2017 notice; contract posts 2026 | No current clause read | Ambiguous: clause not seen | 14 |
| EXIM Bank trainee (`EXIM_MT`) | Occasional | 2026-27: 90, Digital Technology 9; closed 2026-12-20 | IT/CS/ECE 60%; final-year allowed; age 21-28; stipend ₹65,000 | Conditional on: base facts, 60%, next round | 29 |
| NHB Assistant Manager (`NHB_AM`) | Changed | 2024; 2026 notices senior only | Any degree 60% | Conditional on: base facts, 60%, the post returning | 14 |
| NHB deputation posts (`NHB_DEPUTATION`) | Contractual | To 2027-02-02 | Serving bank officers | Not met | 14 |
| NaBFID (`NABFID`) | Occasional | 2026 Senior Analyst | About 4 years' experience | Not met without it | 14 |
| IIFCL Assistant Manager (`IIFCL_AM`) | Occasional | 2026: 37 | B.E. + 2 years | Not met without it | 14 |
| IDBI Junior Assistant Manager (`IDBI_JAM`) | Occasional | 2026-27: 1,100 | Any degree 60%, age 20-25, CTC ₹6.14 to 6.50 lakh | Ambiguous: experience clause disputed | 14 |
| India Post Payments Bank (`IPPB_SO`) | Specialist | 2024: 54 Assistant Manager IT; 2026: 7 contract | 2024 took freshers; 2026 needs 6 years | Not met in 2026 | 31 |
| IBPS's own staff (`IBPS_OWN_POSTS`) | Occasional | Closed 2026-11-12 | IT posts need 2 to 3 years; CTC ₹10.57 and 14.09 lakh | Not met without it | 25 |
| CRNSSBL co-operative bank clerk (`CRNSSBL_JO`) | Occasional | 43 posts to 2026-12-31 | 55%, age 22-35, Marathi | Conditional on: Marathi, 55%, age | not scored separately |

NPCI recruits graduate engineers on campus (60% throughout, no backlogs), and DICGC is staffed by RBI. Neither runs a public exam.

## B.9 Banks hiring IT staff directly (REPORTED-T3, specialist; score 23 as a group)

| Bank (`exam_id`) | Latest IT round | Experience asked at the lowest grade |
|---|---|---|
| Bank of Baroda (`BOB_IT`) | 418 posts, early 2026 | 1 year |
| Bank of India (`BOI_IT`) | 205 posts, September 2026 | 1 year |
| Union Bank (`UNION_IT`) | 250 in 2025; 395 in 2026 | 1 year in 2025; Manager grade up in 2026 |
| Central Bank (`CENTRAL_BANK_IT`) | 275 posts, IT 82, early 2026 | 1 to 2 years (CONFLICT) |
| Punjab & Sind Bank (`PSB_IT`) | 46 posts, December 2026 | 3 years |
| Indian Overseas Bank (`IOB_IT`) | 127 posts, 2025 | 3 years |
| Punjab National Bank (`PNB_SO`) | 2025 | About 3 years |
| Indian Bank (`INDIAN_BANK_IT`) | 14 contract posts, closed 2026-12-01 | Not read |
| Bank of Maharashtra, classed occasional (`BOM_SCALE2`) | 500 Generalist Scale II, open to 2026-12-31 | 3 years as an officer |
| Canara Bank, classed occasional (`CANARA_CONTRACT`) | 2 senior posts, 2026-12-24 to 2027-01-14 | Senior posts |

UCO Bank also hired specialists in 2026 (1 to 3 years) and has no separate `exam_id`. **All direct drives found ask for experience, so they are second-step routes, not entry routes (INFERRED).**

## B.10 How the exams relate

- **An IBPS score works only inside that IBPS process.** It does not reach SBI, RBI, SEBI, NABARD or SIDBI.
- IBPS PO and one Specialist Officer post can both be applied for. An RRB applicant can take Office Assistant plus one officer post. SEBI allows two streams with separate fees. NABARD and SIDBI allow one.
- SBI PO, IBPS PO, IBPS SO and RRB Scale I share the same Scale I pay scale. SEBI, NABARD, SIDBI, RBI Grade A, IFSCA and PFRDA share a starting basic of ₹62,500.

*Trace:* [EXAMINATION_ECOSYSTEM.md](EXAMINATION_ECOSYSTEM.md), [ELIGIBILITY_MASTER_DATABASE.md](ELIGIBILITY_MASTER_DATABASE.md), [SBI](SBI_RESEARCH.md), [IBPS](IBPS_RESEARCH.md), [RRB](IBPS_RRB_RESEARCH.md), [RBI](RBI_RESEARCH.md), [NABARD](NABARD_RESEARCH.md), [SIDBI](SIDBI_RESEARCH.md), [SEBI](SEBI_RESEARCH.md) and [OTHER](OTHER_FINANCIAL_INSTITUTIONS.md) reports. Sources: SBI SRC-0017, 0024, 0027, 0030, 0044; IBPS SRC-0115, 0116, 0120, 0129; RBI SRC-0153 to 0176 (†); SEBI SRC-0249, 0250, 0255; NABARD SRC-0271 to 0294 (†); SIDBI SRC-0295 to 0307; others SRC-0308 to 0370 (†). Cycle: latest found, mostly 2026-27.

# C. Personal examination opportunities

**The B.E. in IT meets the degree-subject rule of all five priority exams (VERIFIED-OFFICIAL clauses).** Everything else is conditional. "Conditions outstanding" lists exactly what must be learned before the verdict can change.

| Exam | Latest cycle | Status on 2026-12-23 | Verdict (INFERRED) |
|---|---|---|---|
| SBI PO | 2026-27 | Interviews from 2026-12-01; final result pending | Conditional on: base facts for the next notice |
| IBPS PO | CRP PO XVI | Interviews held in December 2026 (T3); allotment January 2027 tentative | Conditional on: base facts for the next notice |
| IBPS SO IT Officer | CRP SPL XVI | Interview stage, call letters from 2026-12-12 (VO); allotment January 2027 tentative | Conditional on: base facts for the next notice |
| IBPS RRB Officer Scale I | CRP RRB XV | Mains scheduled for 2026-12-20 (VO); interview January or February 2027 tentative | Conditional on: base facts for the next notice |
| SEBI Grade A IT | "2025" cycle, exams in 2026 | Finished 2026-06-23; no new notice | Conditional on: base facts for the next notice |

## C.1 SBI Probationary Officer

| Item | Detail (cycle 2026-27 unless stated) | Label |
|---|---|---|
| Degree | Any discipline, no minimum percentage. Final-year students may apply if they pass by 2026-09-30 | VO |
| Age | 21-30 on 2026-04-01 (born 1996-04-02 to 2005-04-01); OBC +3 years | VO; OBC birth date 1993-04-02 INF |
| Attempts | General and EWS 6, OBC 9; an attempt counts only if Mains is sat | VO |
| OBC certificate | Issued from 2026-04-01 up to the interview; no extension; category cannot change after registration | VO |
| Fee, bond | ₹750 for OBC; ₹2 lakh bond for 3 years | VO |
| Vacancies | 1,500, OBC 390 | VO |

| Stage | Structure | Role | Label |
|---|---|---|---|
| Prelims | English 40 q/20 min, Quant 30/20, Reasoning 30/20 = 100 marks, 60 min; no sectional cutoff | Screens to about 10x vacancies | VO |
| Mains objective | Reasoning and Computer 40 q/60 marks/50 min; Data Analysis 30/60/45; General, Economy, Banking 60/60/45; English 40/20/40 = 170 q/200/180 min; minimum in each test | Merit | VO |
| Mains descriptive | Email 10, situation analysis 10, report or précis 10 = 30 marks, 30 min | Merit | VO |
| Phase III | Psychometric (not scored), group exercise 20, interview 30; about 3x vacancies called | Merit | VO |
| Final | Mains 230 scaled to 75 + Phase III 50 scaled to 25 | - | VO |

Wrong answers cost a quarter of the question's marks.

- **Syllabus:** SBI's booklets name a few topics (syllogism, coding, data sufficiency, reading comprehension, percentage, profit and loss). The rest is RECONSTRUCTED: puzzles and seating fill about 25 of 30 prelims reasoning questions, and Data Analysis is the hardest Mains test.
- **Salary:** basic ₹48,480 plus four increments = ₹56,480; CTC about ₹21.97 lakh in Mumbai (VO). In-hand about ₹89,630 a month (INF, section D).
- **Job:** two years' probation, then branch and office rotation anywhere in India. The advertisement accepts no location requests. An IT degree gives no claim to an IT desk (INF).
- **Career:** Scale I to Scale VII, and in principle above. Promotion to Scale II took about 3.5 years in a dated secondary source (T3).
- **Advantages (INF):** highest bank-officer pay of the five for a branch post, largest single employer, wide role choice later. **Disadvantages:** all-India transfers, sales targets (T4), bond, one written and interview-heavy selection.
- **Preparation overlap (INF):** a prepared IBPS PO candidate needs little extra beyond the three short descriptive pieces and the group exercise.
- **Conditions outstanding:** date of birth, result date, university recognition, attempts already used, OBC base facts.

*Trace:* [SBI_RESEARCH.md](SBI_RESEARCH.md); SRC-0027, 0028 (corrigendum), 0029, 0031 to 0033. Cycle 2026-27.

## C.2 IBPS Probationary Officer

| Item | Detail (CRP PO XVI) | Label |
|---|---|---|
| Degree | Any discipline, no minimum percentage; result by 2026-07-21 | VO |
| Age | 20-30 on 2026-07-01 (born 1996-07-02 to 2006-07-01); OBC +3 | VO; OBC birth date 1993-07-02 INF |
| Attempts, bond | No attempt limit; bond depends on the allotted bank | VO; bond amounts T3 |
| OBC certificate | Issued from 2026-04-01 up to the interview; Central List | VO |
| Fee | ₹850 | VO |
| Vacancies | 7,565 in the latest table, OBC 2,069, 11 banks (Bank of Baroda 1,900, Canara 1,500, Maharashtra 1,100) | VO |

| Stage | Structure | Role | Label |
|---|---|---|---|
| Prelims | English 30 q/30 marks/20 min, Quant 35/30/20, Reasoning 35/40/20; sectional cutoffs | Screen | VO |
| Main objective | Reasoning 40/60/45, Awareness 50/60/35, English 40/20/35, Data Analysis 40/60/45 = 170 q/200/160 min | Merit | VO |
| Main descriptive | Essay and comprehension, 25 marks, 30 min | Merit | VO |
| Personality test, interview | Test not scored; interview 100, pass 40% (OBC 35%) | Merit | VO |
| Final | Main 80 : interview 20 | - | VO |

- **Syllabus:** section titles are official, with some topics; topic lists are RECONSTRUCTED. Main Reasoning and Data Analysis carry 1.5 marks a question.
- **Salary:** basic ₹48,480 (VO); in-hand about ₹82,238 a month (INF).
- **Job:** general banking in a branch: operations, loans, customer service. One bank describes cashier, maker and checker roles in months 7 to 24 (T3).
- **Career:** Scale I to VII within the allotted bank; time in grade differs by bank (PNB 3 to 5 years, Bank of India 4 to 6, T3).
- **Advantages (INF):** most officer seats, yearly, no attempt limit, no percentage rule. **Disadvantages:** bank and place are decided by merit and preference, sales pressure (T4), IT skills go unused.
- **Preparation overlap (INF):** a clerk plan covers 73% of it. An IBPS SO IT plan covers 48%.
- **Conditions outstanding:** date of birth, result by the registration date, recognition, OBC base facts.

*Trace:* [IBPS_RESEARCH.md](IBPS_RESEARCH.md); SRC-0113, 0116, 0118, 0119, 0123, 0124, 0142. Cycle XVI, 2026-27.

## C.3 IBPS Specialist Officer, IT Officer

| Item | Detail (CRP SPL XVI) | Label |
|---|---|---|
| Degree | Four-year engineering or technology degree in Computer Science, Computer Applications, **Information Technology**, Electronics or related listed branches; or listed PG; or graduate with DOEACC 'B' | VO |
| Percentage, experience, language | None | VO |
| Result date | 2026-07-21 | VO |
| Age | 20-30 on 2026-07-01; OBC +3 | VO |
| OBC certificate, fee | As IBPS PO; ₹850 | VO |
| Vacancies | 376, OBC 104 (Bank of India 110, PNB 100, Indian 75, Central 50, IOB 25, Punjab & Sind 16) | VO |

| Stage | Structure | Role | Label |
|---|---|---|---|
| Prelims | English 25 q/25 marks/20 min, Reasoning 25/25/20, Quant 25/25/20, **Professional Knowledge 25/50/20** = 100 q/125 marks | Screen | VO |
| Mains | English 30/30/25, Reasoning 40/40/35, Quant 30/30/25 | Qualifying | VO |
| Mains Professional Knowledge | 50 q/100 marks/40 min | **Only merit paper** | VO |
| Descriptive | 2 q/25 marks/30 min | Qualifying | VO |
| Final | Professional Knowledge 80 : interview 20 | - | VO |

- **Pattern break:** cycles XIV and XV had no Professional Knowledge in prelims, and a 60-mark Mains paper. XVI cutoffs are not comparable with them.
- **Syllabus:** IBPS publishes no topic list. RECONSTRUCTED weight: databases with SQL and networks very high; operating systems, data structures, algorithms, programming, OOP and security high; software engineering, computer organisation, cloud and AI medium; web low to medium. There is no awareness section.
- **Salary:** same Scale I pay as IBPS PO; in-hand about ₹82,238 a month (INF).
- **Job:** no official duty list exists. Evidence points to application support, monitoring, vendor coordination, security and audit more than coding (T4 and one bank's document, T3). A share of IT officers work in branches; the share is NOT-FOUND.
- **Career:** a specialist career policy reported in March 2026 gives specialists set service in lower scales; a union says it caps some tracks at Scale IV or V (T3).
- **Advantages (INF):** the degree is the whole merit paper, fewer rivals than general exams, permanent post, no percentage bar. **Disadvantages:** vacancies swing from 20 to 376, weak coding exposure, all-India posting.
- **Preparation overlap (INF):** it covers 71% of the SEBI IT plan, the best technical base for SEBI.
- **Conditions outstanding:** date of birth, result by the notice's date, degree title matching the listed branches, OBC base facts.

*Trace:* [IBPS_RESEARCH.md](IBPS_RESEARCH.md); SRC-0115, 0126 to 0128, 0144. Cycle XVI, 2026-27.

## C.4 IBPS RRB Officer Scale I

| Item | Detail (CRP RRB XV) | Label |
|---|---|---|
| Degree | Any bachelor's; IT is among the preferred disciplines, with no published weight; no minimum percentage | VO |
| Result date | 2026-09-21. **Ambiguous:** registration was extended to 2026-09-27 and it is unclear whether this date moved | VO, INF |
| Age | 18-30 on 2026-09-01 (born 1996-09-02 to 2008-09-01); OBC +3 | VO; OBC birth date 1993-09-02 INF |
| Language | Gujarati studied at Class 8 or above, or learned within six months of joining. Not a bar to applying | VO |
| OBC certificate, fee | Issued from 2026-04-01, held at interview, Central List; ₹850 | VO |
| Vacancies | All India 4,256, OBC 1,139. **Gujarat Gramin Bank 600, OBC 162, the largest of the 28 RRBs** | VO |

| Stage | Structure | Role | Label |
|---|---|---|---|
| Prelims | Reasoning 40 q/40 marks/25 min, Quant 40/40/20 = 80 | Screen; no English | VO |
| Mains | Reasoning 40/50/30, Computer 40/20/15, Awareness 40/40/15, English or Hindi 40/40/30, Quant 40/50/30 = 200 q/200/120 min | Merit | VO |
| Interview | 100 marks, pass 40% (OBC 35%), up to 3x called | Merit | VO |
| Final | Mains 80 : interview 20 | - | VO |

- Papers are also offered in Gujarati. Allotment is only within the State chosen.
- **Syllabus:** no topic list. RECONSTRUCTED: puzzles and seating about 20 of 40 in prelims, data interpretation 13 to 16, arithmetic 12 to 14.
- **Salary:** the bank Scale I scale is reported to apply. In-hand up to about ₹82,238 a month is the **upper case**, not confirmed for Gujarat Gramin Bank.
- **Job:** small rural branches of 3 to 5 staff, farm and small-business loans, recovery, cash and customer work (T3). Insurance-selling pressure is claimed (T4, other States).
- **Career:** Scale I to V in the RRB. Time to Scale II is in CONFLICT: 8 years, or 3 to 4.
- **Advantages (INF):** stay in Gujarat for the whole career, large vacancy count, no percentage bar, easy computer section for an IT graduate. **Disadvantages:** rural postings, transfers about every 3 years (T3), little IT work.
- **Preparation overlap (INF):** adding RRB to an IBPS SO IT plan brings the total to 1,000 to 1,450 hours. The extra is awareness, basic computer and speed.
- **Conditions outstanding:** date of birth, result date, OBC base facts, Gujarati at Class 8 or above.

*Trace:* [IBPS_RRB_RESEARCH.md](IBPS_RRB_RESEARCH.md); SRC-0129 (notification), 0130 (corrigendum), 0131 (vacancies of 2026-09-25), 0136. Cycle XV, 2026-27.

## C.5 SEBI Officer Grade A, Information Technology

| Item | Detail ("2025" cycle, advertised 2025-10-30) | Label |
|---|---|---|
| Degree | "Bachelor's Degree in Engineering in any branch" or a degree plus a two-year PG in computing; no minimum percentage since 2018 | VO |
| Final year | May sit Phase I and II; proof needed at Phase III | VO |
| Age | Not over 30 on 2025-09-30; OBC up to +3, only where the stream has OBC posts | VO |
| OBC certificate | Issued from 2025-04-01 and before document checking at interview. **No fallback to General** | VO |
| Fee | ₹1,000 + 18% GST per stream; two streams at most | VO |
| Vacancies | IT 22, OBC 5 (all streams 135) | VO |

| Stage | Structure | Role | Label |
|---|---|---|---|
| Phase I Paper 1 | Awareness, English, Quant, Reasoning: 80 q/100 marks/60 min | Qualifying, 30% | VO |
| Phase I Paper 2 | IT: 50 q/100 marks/40 min | Qualifying, 40%; aggregate 40% | VO |
| Phase II Paper 1 | English essay 30, précis 30, comprehension 40; 60 min | Merit, weight 1/3, minimum 30% | VO |
| Phase II Paper 2 | IT: 100 q/100 marks/180 min, 1/4 penalty | Merit, weight 2/3, minimum 40%; aggregate 50% | VO |
| Interview | 15 marks; top 3x called | Merit | VO |
| Final | 85% of the Phase II weighted score + interview | - | VO |

- **Format risk:** Phase II was a coding test in 2020, both 2022 cycles and 2024, and multiple choice in 2025. In 2024, 70 of the 77 shortlisted scored full marks in the coding test, so English and the interview decided the order (VO).
- **Official IT syllabus and weights (VO):** Phase I: databases 10, SQL 10, programming in Java/C/C++ 30, Python/R 10, algorithms 10, networking 10, security 10, warehousing 5, shell 5. Phase II: data structures 40, algorithms 30, OOP 20, strings 10. Operating systems, software engineering and computer architecture are not listed.
- **Competition (VO, 2025, IT-only applicants):** 20,492 applied, 14,799 sat Phase I, 2,229 qualified, 2,061 sat Phase II, 74 interviewed, 22 selected.
- **Salary:** basic ₹62,500; advertised gross about ₹1,84,000 without a flat or ₹1,43,000 with one, **both including SEBI's pension contribution** (VO). In-hand about ₹1,47,431 without a flat or ₹1,14,749 with one (INF).
- **Job:** any department or office "irrespective of their streams". Technology work is documented (investigation tools, AI projects, cyber audits), but no IT posting is promised. 1,004 of 1,105 staff were in Mumbai on 2026-03-31 (VO).
- **Career:** Grades A to F. Promotion up to Grade C is not vacancy-based (VO); years needed are not published.
- **Advantages (INF):** highest pay of the five, regulatory work, degree-based paper, published marks. **Disadvantages:** few seats, irregular notices, Mumbai cost, format can change.
- **Preparation overlap (INF):** a SEBI plan covers 94% of IBPS SO IT.
- **Conditions outstanding:** date of birth on the next reference date, degree proof by interview, recognition, OBC base facts, whether a Gujarat certificate also needs a validity certificate (Ambiguous).

*Trace:* [SEBI_RESEARCH.md](SEBI_RESEARCH.md); SRC-0249 (advertisement), 0250, 0252, 0254, 0256, 0258 to 0261, 0264. Cycle 2025.

## C.6 Preparation overlap between targets (INFERRED)

Extra hours needed after the first plan, and the share of the second plan already covered.

| Already prepared for | Clerk posts | SBI/IBPS PO | IBPS SO IT | SEBI IT |
|---|---|---|---|---|
| Clerk posts | - | 210-420 h (73%) | 300-450 h (60%) | 390-620 h (58%) |
| SBI/IBPS PO | 10-20 h (98%) | - | 290-440 h (61%) | 360-570 h (61%) |
| IBPS SO IT | 240-350 h (65%) | 430-750 h (48%) | - | 260-430 h (71%) |
| SEBI IT | 120-160 h (83%) | 290-520 h (65%) | 50-70 h (94%) | - |

*Trace:* [COMMON_SYLLABUS_MATRIX.md](COMMON_SYLLABUS_MATRIX.md), [PERSONALIZED_PREPARATION_ROADMAP.md](PERSONALIZED_PREPARATION_ROADMAP.md).

# D. Salary and career comparison

## D.1 What each figure means

- **Basic** is the stage in the pay scale. **Gross** is basic plus cash allowances before deductions. **In-hand** is gross minus deductions. **CTC** is the employer's yearly cost. Never compare across these columns.
- **Bases differ inside "gross" too.** SEBI's advertised gross *includes* its own pension contribution. RBI's advertised gross *excludes* house rent allowance (HRA). SBI publishes CTC, not gross, for PO.
- **Pay settlement in force:** 12th Bipartite Settlement and 9th Joint Note of 2024-03-08, effective 2022-11-01 to 2027-10-31 (VO). The next one is due from 2027-11-01 and is not agreed.
- **Dearness allowance:** 31.33% of basic for November 2026 to January 2027 (T3). It resets each quarter.

**Model assumptions for in-hand (INF):** December 2026, large city (Mumbai or Ahmedabad), DA 31.33%, employee pension contribution 10% of basic plus DA, professional tax ₹200, new income-tax regime for FY 2026-27, no loans or voluntary deductions. SBI also deducts its own provident fund.

## D.2 Main comparison, monthly unless stated

| Post | Basic | Advertised gross (basis) | Modelled gross | Pension + PF + professional tax | Income tax | In-hand (INF) | CTC a year |
|---|---|---|---|---|---|---|---|
| SBI PO | ₹56,480 with increments | not published | ₹1,02,896 | ₹13,266 | 0 | **₹89,630** | ₹21.97 lakh, Mumbai (VO) |
| IBPS PO | ₹48,480 (VO) | not published | ₹88,805 | ₹6,567 | 0 | **₹82,238** | NF |
| IBPS SO IT Officer | ₹48,480 (VO) | not published | ₹88,805 | ₹6,567 | 0 | **₹82,238** | NF |
| RRB Officer Scale I | ₹48,480 (T3 for RRBs) | not published | ₹88,805 | ₹6,567 | 0 | ₹82,238, upper case | NF |
| RRB Scale II | ₹64,820 (T3) | not published | ₹1,19,118 | ₹8,713 | ₹7,207 | ₹1,03,197, upper case | NF |
| RRB Scale III | ₹85,920 (T3) | not published | ₹1,56,780 | ₹11,484 | ₹13,977 | ₹1,31,320, upper case | NF |
| SBI Junior Associate | ₹26,730 (VO) | about ₹46,000, Mumbai (VO) | ₹48,263 | ₹6,383 | 0 | ₹41,880 | NF |
| IBPS CSA | ₹24,050 (VO) | not published | ₹43,536 | ₹3,358 | 0 | ₹40,178 | NF |
| RRB Office Assistant | ₹24,050 (T3) | not published | ₹43,536 | ₹3,358 | 0 | ₹40,178, upper case | NF |
| SEBI Grade A, no flat | ₹62,500 (VO) | ₹1,84,000, includes employer pension (VO) | ₹1,74,730 | ₹9,494 | ₹17,805 | **₹1,47,431** | Last stated in 2015: ₹12.13 lakh |
| SEBI Grade A, flat | ₹62,500 (VO) | ₹1,43,000, same basis (VO) | ₹1,33,730 | ₹9,494 | ₹9,487 | ₹1,14,749 | - |
| RBI Grade B, HRA | ₹78,450 (T3) | ₹1,54,936, excludes HRA (T3) | ₹1,74,163 | ₹11,737 | ₹17,657 | **₹1,44,769** | NF |
| RBI Grade B, flat | ₹78,450 (T3) | as above | ₹1,62,396 | ₹11,737 | ₹15,145 | ₹1,35,514 | NF |
| RBI Grade A, HRA | ₹62,500 (T3) | ₹1,33,730, excludes HRA (T3) | ₹1,43,105 | ₹9,494 | ₹11,132 | ₹1,22,478 | NF |
| RBI Grade A, flat | ₹62,500 (T3) | as above | ₹1,33,730 | ₹9,494 | ₹9,487 | ₹1,14,749 | NF |
| RBI Assistant ‡ | ₹29,000 (T3) | ₹58,514, excludes HRA (T3) | as advertised | about ₹3,825 | 0 | ₹54,689 | NF |
| SIDBI Grade A ‡ | ₹62,500 (VO) | ₹1,20,000, basis not stated (VO) | as advertised | ₹8,408 | ₹7,345 | ₹1,04,247 | ₹30 to 34 lakh (VO) |
| NABARD Grade A | ₹62,500 (T3) | CONFLICT: ₹1,33,730 or ₹1,60,699 (T3) | not modelled | - | - | NF | NF |

‡ These rest on the advertised gross as printed, on a different date or basis. **Do not rank them against the others.** Small differences of ₹1 are rounding. The "Pension + PF + professional tax" column is summed here from the separate deductions in the salary report.

Cheaper housing lowers cash: an SBI PO in a bank house shows about ₹83,813 in hand, and an IBPS Scale I officer about ₹77,221, because HRA is not paid.

- SEBI's own payroll for September 2026 gives a check: 129 of 132 Assistant Managers at the starting basic had gross pay of ₹1,30,329, without house allowance (VO, aggregated).
- Employer pension contribution (14%) is outside every modelled gross: ₹10,385 for SBI PO, ₹8,914 for Scale I, about ₹4,422 to 4,915 for clerks.

## D.3 Pay scales, allowances and benefits

| Group | Scale | Label |
|---|---|---|
| Bank clerk | ₹24,050 to 64,480 | VO |
| Bank Scale I / II / III / IV | ₹48,480-85,920 / 64,820-93,960 / 85,920-1,05,280 / 1,02,300-1,20,940 | VO |
| Bank Scale V / VI / VII | ₹1,20,940-1,35,020 / 1,40,500-1,56,500 / 1,56,500-1,73,860 | VO |
| SEBI Grade A / B / C / D | ₹62,500-1,26,100 / 78,450-1,41,600 / 1,10,850-1,64,800 / 1,53,200-1,95,400 | VO |

| Item | Banks | RBI, SEBI, NABARD, SIDBI |
|---|---|---|
| Special allowance | 26.5% of basic in Scale I, 28.3% in II and III, plus DA (VO) | Grade and other allowances, by body |
| House rent | 10%, 9% or 8% for officers; 10.25% for clerks (VO); or a bank or leased house | RBI 15% of pay if no flat (T3); SEBI flat subject to availability (VO) |
| City, location, learning | ₹2,300 or 1,900; ₹1,200; ₹850 (VO) | By body |
| Pension | National Pension System; employee 10%, employer 14% (VO) | Same system; 14% at regulators is an assumption |
| Provident fund | SBI has its own 10% fund with matching bank share after 5 years (VO, 2015 text) | By body |
| Leave | SBI 33 days privilege and 12 casual (VO) | SEBI 30 and 12 |
| Medical, loans, travel | Medical cover, staff loans, leave fare concession | Same kinds; SEBI adds a lunch and computer scheme (VO) |
| Exam increments | JAIIB 1, CAIIB 2 for officers | - |

## D.4 Progression (PROJECTION)

**Basic pay at joining, year 5, year 10 and year 15, on today's scales.** No future settlement or DA is added. Promotion years are assumptions, because promotion policies are internal.

| Post | No promotion | With promotion (years assumed) |
|---|---|---|
| SBI PO | 56,480 / 67,160 / 80,560 / 85,920 | 56,480 / 69,840 / 91,280 / 1,11,240 (4, 8, 12) |
| IBPS PO, SO IT, RRB Scale I | 48,480 / 58,480 / 69,840 / 83,240 | 48,480 / 67,160 / 88,600 / 1,08,260 (4, 9, 13), or 48,480 / 58,480 / 75,200 / 93,960 (6, 12) |
| SBI Junior Associate | 26,730 / 35,020 / 45,700 / 57,400 | 26,730 / 35,020 / 56,480 / 75,200 (officer in year 6) |
| IBPS CSA, RRB Office Assistant | 24,050 / 31,370 / 41,020 / 52,720 | - |
| Grade A at SEBI, RBI, NABARD, SIDBI | 62,500 / 80,950 / 1,01,200 / 1,21,450 | 62,500 / 86,550 / 1,06,800 / 1,31,800 (4, 11) |
| RBI Grade B | 78,450 / 98,700 / 1,18,950 / 1,41,600 | 78,450 / 98,700 / 1,23,000 / 1,58,300 (7, 14); year 15 is optimistic |

Promotion evidence, work-life balance and duties are compared in section I.

*Trace:* [SALARY_COMPARISON.md](SALARY_COMPARISON.md), [data/salary.csv](data/salary.csv). Sources: SRC-0015 (officer pay circular), 0016 (clerk pay circular), 0003, 0027, 0030, 0249, 0265, 0270, 0300, 0156†, 0159†, 0278†. As of December 2026. Stability C.

# E. Unified syllabus

**One core of quantitative aptitude, reasoning and English serves all 13 mapped exams.** Awareness serves 12, basic computer 7, professional IT 4. The four IT papers overlap heavily, so IT study is the second reusable block.

**How well each list is known**

| Exam | What the organisation publishes |
|---|---|
| SEBI Grade A IT, SIDBI Grade A | Full topic lists (VO) |
| NABARD Grade A IT | Topic list, read as an extract from the 2024 advertisement (T3 †) |
| SBI Assistant Manager (System) | Official technical list (VO, 2024) |
| SBI, IBPS and RRB general exams, **IBPS SO IT** | Test titles and a few sample topics only; the rest is RECONSTRUCTED or unverified |
| RBI | Section titles as extracts (T3 †) |

The dataset holds 962 topic cells: 100 official, 25 official seen as an extract, 216 reconstructed, 314 unverified, 307 not in the exam. **"Unverified" means no evidence either way, not "not asked".**

## E.1 Which section is in which exam

| Section | SBI PO | SBI JA | IBPS PO | IBPS CSA | SO IT | RRB I | RRB OA | RBI B † | RBI Asst † | RBI A † | SEBI IT | NABARD IT † | SIDBI A |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Quantitative aptitude | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Reasoning | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| English, objective | Yes | Yes | Yes | Yes | Yes | Yes, Mains only | Yes, Mains only | Yes | Yes | Yes | Yes | Yes | Yes |
| Descriptive writing | Yes | No | Yes | No | Yes, qualifying | No | No | Yes | No | Yes | Yes | Yes | Yes |
| Awareness | Yes | Yes | Yes | Yes | **No** | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Basic computer | Yes | Yes | No | No | No | Yes | Yes | No | Yes | No | No | Yes | Yes |
| Professional IT | No | No | No | No | **Yes** | No | No | No | No | No | **Yes** | **Yes** | **Yes** |

In both RRB Mains, Hindi may be taken in place of English. Columns with † are REPORTED-T3; the rest are VERIFIED-OFFICIAL.

## E.2 Common banking subjects

The last column counts the exams, of 13, where the topic is official or recalled. Subtopics are INFERRED normal scope unless an exam names them.

**Quantitative aptitude**

| Topic | Subtopics | Exams |
|---|---|---|
| Arithmetic foundation | Number sense, fractions, BODMAS, factors, algebra, exponents | base for all |
| Simplification | Exact value, approximation | 9 |
| Number properties | Divisibility, HCF, LCM | 3 |
| Percentage | Base and change, successive change | 5 |
| Ratio, partnership; average and ages | Shares, capital-time; group change, age equations | 4; 4 |
| Profit and loss; interest | Prices, discount; simple, compound, difference | 5; 3 |
| Mixture; mensuration | Alligation, replacement; 2D and 3D | 1; 2 |
| Time and work; speed | Pipes, efficiency; trains, boats, relative speed | 4; 4 |
| Permutation, combination, probability | Selection, arrangement, simple events | 0, unverified |
| Number series; quadratic comparison | Missing or wrong term; two equations | 11; 7 |
| Basic data interpretation | Table, bar, line, pie, radar | 12 |
| Advanced data interpretation | Caselet, missing data, double pie, Venn, arithmetic sets | 8 |
| Data sufficiency, quantity comparison | Two or three statements | 4 |

**Reasoning**

| Topic | Subtopics | Exams |
|---|---|---|
| Puzzles | Floor or flat, box, day or month, category, comparison | 12 |
| Seating | Linear, parallel rows, circular, square | 11 |
| Inequality; syllogism | Direct, coded; only a few, possibility, either-or | 10; 9 |
| Direction; blood relation; coding | Turns, shadow; family tree, coded; letter, sentence, operator | 9; 7; 7 |
| Alphanumeric and order | Position, word formation, ranking | 7 |
| Machine input-output; data sufficiency | Word and number shifting; statements | 7; 6 |
| Critical reasoning | Argument, assumption, cause and action | 6 |

**English**

| Topic | Subtopics | Exams |
|---|---|---|
| Reading comprehension | Fact, inference, tone, vocabulary in context | 10 |
| Errors and correction; para jumbles | Grammar rules, phrase replacement; ordering, odd sentence | 6; 6 |
| Cloze; fillers; vocabulary | Passage blanks; single, double; synonyms, idioms, usage | 5; 4; 5 |
| Grammar base | Parts of speech, tense, agreement, articles, prepositions | base for all |

**General, banking and financial awareness**

| Topic | Subtopics | Exams |
|---|---|---|
| Banking system and regulation | Bank types; RBI Act 1934, Banking Regulation Act 1949, Negotiable Instruments Act 1881, SARFAESI Act 2002, Insolvency and Bankruptcy Code 2016, Payment and Settlement Systems Act 2007; bad loans, Basel III; customer protection | 9 |
| Monetary policy | Inflation target, policy committee, rates, reserves, liquidity | 2 named separately |
| Markets and digital payments | Money and capital markets, regulators, UPI, NEFT, RTGS, cards, digital rupee | 5 |
| Economy, budget, schemes | GDP, deficits, taxes, payments balance, main schemes, IMF, World Bank | 8 |
| Current affairs; static knowledge | About six months before the main exam; headquarters, awards, places | 9; 6 |

**Basic computer:** fundamentals and operating system use; MS Office and shortcuts; internet and cyber safety; number systems and logic. Topic evidence is thin: most cells are unverified.

## E.3 Subjects by exam family

| Family | Exams | What it adds to the core |
|---|---|---|
| Clerk | SBI JA, IBPS CSA, RRB Office Assistant, RBI Assistant | High speed on one-step questions, awareness, basic computer in most, local language. No descriptive paper |
| PO | SBI PO, IBPS PO, RBI Grade A | Multi-variable puzzles, multi-source data interpretation, longer awareness paper, descriptive writing |
| RRB officer | RRB Scale I | Clerk-like papers for an officer post: awareness and computer, no descriptive paper |
| IT specialist | IBPS SO IT; also SBI AM (System), insurer IT | Professional knowledge. In IBPS SO IT the core is qualifying and there is no awareness paper |
| Regulator, IT | SEBI IT, NABARD IT, SIDBI IT | IT paper plus graded English; NABARD adds economic, agriculture and decision-making parts |
| Regulator, general | RBI Grade B, SEBI General, NABARD General, SIDBI General | Economics, finance, management, law or agriculture |

**PO-specific topics:** advanced data interpretation, complex puzzles, critical reasoning, essay, report, précis, situation analysis. **Clerk-specific emphasis:** simplification, series, direct arithmetic, quick inequality and syllogism; State language.

## E.4 Professional IT

| Topic | Subtopics | SO IT (REC) | SEBI (VO) | NABARD (T3 †) | SIDBI (VO) |
|---|---|---|---|---|---|
| DBMS | Architecture, ER and relational models, keys, algebra, normal forms, transactions, concurrency, indexing, NoSQL, OLAP | Yes | Yes | Yes | Yes |
| SQL | DDL, DML, DCL, TCL, joins, sets, grouping, nesting, views, triggers | Yes | Yes | - | - |
| Computer networks | Media, topology, OSI and TCP/IP, data link, addressing, routing, transport, application protocols, devices | Yes | Yes | Yes | Yes |
| Operating systems | Processes, scheduling, synchronisation, deadlock, memory, storage | Yes | **Not listed** | Yes | Yes |
| Data structures | Arrays, lists, stacks, queues, trees, graphs, hashing | Yes | Yes | Yes | Yes |
| Algorithms | Complexity, sorting, searching, greedy, dynamic programming, graphs | Yes | Yes | - | Yes |
| C, C++, Java | Output tracing, pointers, scope, exceptions, collections | Yes | Yes | Yes | Yes |
| Python or R | Data types, slicing, functions, data handling | Yes | Yes | Yes | Yes |
| Object-oriented programming | Classes, inheritance, polymorphism, abstraction | Yes | Yes | Yes | Yes |
| Strings, regular expressions; shell and UNIX | Matching, manipulation; commands, scripts | Yes | Yes | - | - |
| Information security | CIA triad, cryptography, attacks, controls, audit, continuity, IT Act 2000 | Yes | Yes | Yes | Yes |
| Software engineering; architecture | Life cycle, testing, design; processor, memory, logic | Yes | **Not listed** | Yes | Yes |
| Web and APIs; AI, big data, IoT | HTTP, services; learning types, data tools | Yes | - | - | Yes |
| Cloud | Service and deployment models, virtualisation | Yes | - | - | - |
| Data warehousing | ETL, cubes, star and snowflake schemas | - | Yes | - | Yes |
| Numerical and statistical computing | Numerical methods, statistics | - | - | Yes | Yes |
| Management information systems | Reporting and decision systems | - | - | - | Yes |

## E.5 Regulatory and exam-exclusive subjects

| Subject | Exams | Content held |
|---|---|---|
| Economic and Social Issues | RBI Grade B, NABARD; part of SIDBI | Growth, poverty, jobs, sustainable development, inflation, reforms, payments balance, population, health, education, gender, social justice |
| Agriculture and Rural Development | NABARD only | Crops, soil, irrigation, animal husbandry, fisheries, forestry, climate, rural credit, schemes, village councils |
| Finance and Management | RBI Grade B; finance also in SIDBI | Financial system, markets, risk, accounting; management theory, leadership, ethics |
| Decision making (separate test) | NABARD only | Situation choices |
| MSME policy and finance | SIDBI only | Definitions, schemes, credit |
| Situation analysis, report | SBI PO | Short descriptive pieces |
| Commerce, companies law, costing, economics | SEBI General | Official list in the SEBI report |

The regulatory lists are outlines, not full syllabi (gap C8).

## E.6 How the exams relate (INFERRED)

- **RRB Scale I and Office Assistant** share prelims structure, so one preparation serves both.
- **IBPS PO and SBI PO** share almost everything; SBI adds shorter and more varied writing.
- **IBPS SO IT sits inside SEBI IT:** 94% of its hours are covered by a SEBI plan. SEBI drops operating systems, software engineering and architecture, and adds warehousing, code tracing, graded English and awareness.
- **RBI Grade B and NABARD** share Economic and Social Issues and little else beyond the core.
- **Data interpretation and puzzles** are the highest-return topics: each appears in 12 of 13 exams.

*Trace:* [UNIFIED_SYLLABUS.md](UNIFIED_SYLLABUS.md), [COMMON_SYLLABUS_MATRIX.md](COMMON_SYLLABUS_MATRIX.md), [data/topic_exam_matrix.csv](data/topic_exam_matrix.csv). Sources: SRC-0017, 0032, 0034, 0115, 0116, 0120, 0129, 0249, 0252, 0256, 0300, 0160†, 0278†. Cycles 2024 to 2026. Labels as shown.

# F. Learning difficulty and preparation

**Everything in this section is INFERRED.** No study of hours per topic was found. Use the figures to compare topics and test a schedule, not as facts. The candidate's own logged hours should replace them.

## F.1 How the hours were built

- Exam-ready hours = concept hours + practice hours + spaced revision. Practice hours = question count × working time per question.
- Question count = 80, 120 or 160 by complexity × 0.75, 1 or 1.75 by exam weight.
- **Sound base:** school and engineering maths and basic aptitude are known; bank-exam speed is not. This is the main case. **Weak base:** weak recall and slow arithmetic.
- A 47-minute, 80-question diagnostic decides between the two, topic by topic. It has not been taken.
- **IT hours assume relearning by an IT graduate.** No further credit is taken for the degree.
- Weekly hours are cut by 15% for missed time.

## F.2 Topic table

Hours are ranges. "Concept" and "Practice" are for the sound base. "Ready" includes revision. Class: F foundation, I intermediate, A advanced.

| Topic | Class | Difficulty | Prerequisite | Concept h | Practice h | Ready, sound | Ready, weak |
|---|---|---|---|---|---|---|---|
| **Quantitative aptitude** | | | | | | | |
| Arithmetic foundation | F | Beg. | School arithmetic | 3-5 | 3-4 | 7-11 | 17-28 |
| Simplification, approximation | F | Beg. to Int. | Foundation | 0.5-1 | 3-5 | 5-8 | 8-12 |
| Number properties, HCF, LCM | F | Beg. | Foundation | 0.75-1.2 | 2-3 | 4-6 | 7-11 |
| Percentage | F | Beg. to Int. | Fractions | 1-1.5 | 5-7 | 7-10 | 12-17 |
| Ratio and partnership | F | Beg. to Int. | Fractions | 0.75-1.2 | 3-4 | 5-7 | 8-12 |
| Average and ages | F | Beg. to Int. | Ratio, equations | 0.75-1 | 3-4 | 5-7 | 8-12 |
| Profit, loss, discount | I | Int. | Percentage, ratio | 0.75-1.2 | 5-7 | 8-11 | 12-17 |
| Simple and compound interest | I | Int. | Percentage | 1-1.5 | 5-7 | 8-11 | 13-18 |
| Mixture and alligation | I | Int. | Ratio, average | 0.75-1.2 | 4-5 | 7-10 | 10-15 |
| Time and work, pipes | I | Int. | Fractions, LCM | 1-1.5 | 5-7 | 8-12 | 13-19 |
| Speed, trains, boats | I | Int. | Ratio, unit conversion | 1-1.8 | 5-7 | 8-12 | 13-20 |
| Mensuration | I | Int. | Equations, percentage | 1-1.5 | 4-5 | 7-10 | 11-16 |
| Permutation, combination, probability | A | Adv. | Factorials, fractions | 1.5-2.2 | 5-8 | 11-16 | 17-25 |
| Number series | I | Beg. to Adv. | Squares, cubes, tables | 0.75-1.2 | 6-9 | 10-14 | 14-21 |
| Quadratic comparison | F | Beg. | Factorisation | 0.75-1 | 2-3 | 4-6 | 7-10 |
| DI: table, bar, line, pie | F | Beg. to Int. | Percentage, ratio, average | 4-6 | 9-13 | 16-23 | same |
| DI: caselet, missing and arithmetic data | A | Adv. | Basic DI, all arithmetic | 6-10 | 15-22 | 25-38 | same |
| Data sufficiency, quantity comparison | I | Int. | All arithmetic | 3-4 | 5-7 | 10-14 | same |
| **Reasoning** | | | | | | | |
| Puzzles (floor, box, day, category) | A | Int. to Adv. | Ordering, patience with cases | 8-12 | 14-21 | 26-39 | same |
| Seating (linear, circular, square) | A | Int. to Adv. | Left-right rules | 6-10 | 14-21 | 24-37 | same |
| Syllogism | F | Beg. to Int. | Venn diagrams | 0.75-1 | 2-3 | 4-6 | 7-10 |
| Inequality | F | Beg. | None | 0.5-0.75 | 2-3 | 4-5 | 6-9 |
| Coding-decoding | F | Beg. to Int. | Alphabet positions | 0.75-1.2 | 4-5 | 7-10 | 10-15 |
| Blood relation | F | Beg. to Int. | None | 0.5-1 | 2-4 | 4-7 | 7-11 |
| Direction and distance | F | Beg. | Pythagoras triples | 0.5-0.75 | 2-4 | 4-6 | 7-10 |
| Alphanumeric, order, word formation | F | Beg. | Alphabet positions | 0.75-1 | 2-3 | 4-6 | 7-10 |
| Machine input-output | I | Int. | Ordering | 3-5 | 6-9 | 12-17 | same |
| Reasoning data sufficiency | I | Int. | All reasoning | 3-4 | 5-7 | 10-14 | same |
| Critical reasoning | A | Adv. | Reading comprehension | 5-8 | 8-12 | 17-26 | same |
| **English** | | | | | | | |
| Grammar base | F | Beg. to Int. | School English | 12-20 | 4-6 | 19-30 | same |
| Reading comprehension | A | Int. to Adv. | Daily reading | 6-10 | 15-22 | 25-38 | same |
| Cloze and fillers | I | Int. | Grammar, vocabulary | 3-5 | 4-6 | 10-15 | same |
| Error detection and correction | I | Int. | Grammar base | 4-6 | 8-11 | 14-21 | same |
| Para jumbles | I | Int. | Reading, connectors | 3-5 | 6-9 | 12-17 | same |
| Vocabulary, idioms, spelling | F | Beg. to Int. | Reading | 8-12 | 4-6 | 14-20 | same |
| **Basic computer awareness** | | | | | | | |
| Basic computer awareness | F | Beg. | None | 6-10 | 4-6 | 12-18 | same |
| **Professional IT** | | | | | | | |
| DBMS theory | I | Int. | Degree course | 10-15 | 10-15 | 23-33 | same |
| SQL | I | Int. | DBMS | 8-12 | 10-15 | 21-30 | same |
| Computer networks | I | Int. | Binary numbers | 12-18 | 14-20 | 30-44 | same |
| Operating systems | I | Int. | Degree course | 8-12 | 6-9 | 16-24 | same |
| Data structures | I | Int. | One language | 10-16 | 14-20 | 28-42 | same |
| Algorithms | A | Adv. | Data structures | 12-20 | 8-11 | 24-37 | same |
| C, C++, Java | I | Int. | Programming basics | 12-20 | 14-20 | 30-46 | same |
| Python (or R) | F | Beg. to Int. | Programming basics | 8-14 | 6-9 | 16-26 | same |
| OOP, strings, regex | I | Int. | One OOP language | 6-10 | 6-9 | 14-22 | same |
| Information security | I | Int. | Networks | 8-12 | 9-13 | 20-29 | same |
| Software engineering, systems analysis | F | Beg. | None | 5-8 | 4-5 | 10-15 | same |
| Architecture, digital logic | I | Int. | Number systems | 6-10 | 4-6 | 13-20 | same |
| Web, APIs, cloud | F | Beg. | Networks | 5-8 | 4-5 | 10-15 | same |
| AI, ML, big data, IoT | I | Int. | Basic statistics | 6-10 | 4-6 | 13-20 | same |
| **SEBI-only IT additions** | | | | | | | |
| Data warehousing | F | Beg. | DBMS | 4-6 | 3-4 | 8-12 | same |
| Shell and UNIX | F | Beg. | OS | 5-8 | 3-4 | 9-14 | same |
| **General, banking and financial awareness** | | | | | | | |
| Banking system, regulation, bank products | F | - | None | - | - | 24-35 | same |
| RBI functions, monetary policy, circulars | I | - | Banking system block | - | - | 19-28 | same |
| Financial markets and institutions | I | - | Banking system block | - | - | 14-21 | same |
| Economy, budget, survey | I | - | Newspaper reading | - | - | 16-25 | same |
| Government schemes | F | - | None | - | - | 12-18 | same |
| Digital payments and fintech | F | - | Banking system block | - | - | 7-11 | same |
| Static general knowledge | F | - | None | - | - | 12-18 | same |
| Current affairs: 2-3 h a week for 26 weeks | F | - | None | - | - | 64-98 | same |
| **Descriptive writing** | | | | | | | |
| Essay | A | - | Grammar base; awareness | - | - | 9-12 | same |
| Précis | I | - | Reading comprehension | - | - | 5-7 | same |
| Comprehension answers | I | - | Reading comprehension | - | - | 3-4 | same |
| Email, letter, report, situation | I | - | Grammar base | - | - | 5-7 | same |
| Typing practice | F | - | None | - | - | 8-15 | same |
| **Mock tests** | | | | | | | |
| Prelims mocks | - | - | - | - | - | 52-68 | same |
| Mains mocks | - | - | - | - | - | 60-78 | same |
| Sectional timed tests | - | - | - | - | - | 36-48 | same |
| IT paper mocks | - | - | - | - | - | 25-35 | same |
| **Papers with block estimates** | | | | | | | |
| Economic and Social Issues (NABARD, RBI Grade B) | - | - | - | - | - | 90-140 | same |
| Agriculture and Rural Development (NABARD) | - | - | - | - | - | 60-90 | same |
| Finance and Management (RBI Grade B) | - | - | - | - | - | 100-150 | same |
| Decision making (NABARD) | - | - | - | - | - | 5-8 | same |

**Section totals (sound / weak):** quantitative aptitude 157-227 / 222-328 h; reasoning 117-172 / 133-196; English 94-141; computer 12-18; IT 269-404; SEBI additions 18-27; awareness 168-254; writing 30-45; mocks up to 173-229 (all four kinds). The common core is 400-590 h, which is 53% of an IBPS SO IT plan and 43% of a PO plan.

## F.3 Total hours by target

| Target | Sound base | Weak base |
|---|---|---|
| Prelims only | 460-660 | 540-780 |
| Clerk level, and RRB Scale I by assumption | 700-1,010 | 780-1,130 |
| IBPS SO IT | 760-1,100 | 840-1,230 |
| PO level (SBI, IBPS; RBI Grade A looks similar) | 890-1,410 | 970-1,530 |
| SEBI Grade A IT | 960-1,460 | 1,040-1,590 |
| IBPS SO IT + RRB Scale I | 1,000-1,450 | 1,080-1,580 |
| PO + IBPS SO IT | 1,180-1,850 | 1,270-1,970 |
| PO + IT + SEBI | 1,250-1,980 | 1,330-2,110 |

Extra on top of a core plan: NABARD 155-238 h, RBI Grade B 190-290 h. No full model exists for NABARD, RBI Grade B or insurers.

## F.4 Common learning order

1. Arithmetic foundation and grammar base; diagnostic and one full mock in week 1.
2. Inequality, direction, alphanumeric, syllogism, blood relation.
3. Percentage, ratio, average, simplification.
4. Quadratics, series, basic data interpretation.
5. Seating, puzzles, coding; one set of each every day.
6. Reading and vocabulary daily from here on.
7. Remaining arithmetic; then caselets, data sufficiency, input-output, critical reasoning; errors, cloze, para jumbles.
8. Awareness and basic computer beside steps 5 to 7. Start daily current affairs six months before a main exam.
9. IT in this order: DBMS and SQL, networks, operating systems, data structures and algorithms, programming, security, then the rest. **Do not leave IT for the end:** IBPS SO tests it in prelims since 2026.
10. Mains-level sets, writing and mains mocks; then exam-only topics.

| Stage | Sound base, hours |
|---|---|
| 1 Foundation | 50-70 |
| 2 High-yield core | 150-220 |
| 3 Remaining prelims topics | 260-370 |
| 4 Awareness and computer | 180-270 |
| 5 IT | 290-440 |
| 6 PO mains depth | 270-500 |
| 7 SEBI additions | 70-140 |

## F.5 Exam-specific preparation

| Target | Add | Leave out | Watch for |
|---|---|---|---|
| IBPS SO IT | All IT blocks; two short English tasks | Awareness; mains-level data interpretation | A minimum in every test |
| RRB Scale I | Awareness, basic computer | Descriptive; English for prelims | 40 quant questions in 20 minutes |
| IBPS PO | Mains puzzles and data analysis, awareness, essay | IT | Descriptive marks count |
| SBI PO | Same, plus email, situation analysis, report, précis | IT | Highest prelims bar; minimum in each Mains test |
| SEBI IT | Shell, warehousing, code tracing; essay, précis | Mains-level data interpretation | English is one third of Phase II |
| RBI Grade A | Essay, précis | IT | Reported one-third penalty (T3) |
| NABARD IT | Economics, agriculture, decision making | - | Phase I merit marks lie outside IT |
| RBI Grade B | Economics, finance, management, long answers | IT | 25 minutes for 80 awareness questions |
| Clerk posts | Numerical speed; Gujarati | Descriptive | Rank rests on the main exam alone |

## F.6 Scenarios at constant weekly hours (sound base)

**Covered** = hours reach the high estimate. **Possible** = they reach only the low estimate. A percentage is the share of the midpoint reached. Each cell assumes all hours go to that one target. **Coverage is not selection.**

| Period | Hours a week | Study hours | Prelims | Clerk, RRB | IBPS SO IT | PO | SEBI IT |
|---|---|---|---|---|---|---|---|
| 3 months | 10 | 110 | 20% | 13% | 12% | 10% | 9% |
| | 20 | 220 | 40% | 26% | 24% | 19% | 18% |
| | 30 | 330 | 60% | 39% | 36% | 29% | 27% |
| | 40 | 440 | 79% | 52% | 48% | 38% | 36% |
| 6 months | 10 | 220 | 40% | 26% | 24% | 19% | 18% |
| | 20 | 440 | 79% | 52% | 48% | 38% | 36% |
| | 30 | 660 | covered | 78% | 71% | 58% | 55% |
| | 40 | 880 | covered | possible | possible | 77% | 73% |
| 9 months | 10 | 330 | 60% | 39% | 36% | 29% | 27% |
| | 20 | 660 | covered | 78% | 71% | 58% | 55% |
| | 30 | 990 | covered | possible | possible | possible | possible |
| | 40 | 1,330 | covered | covered | covered | possible | possible |
| 12 months | 10 | 440 | 79% | 52% | 48% | 38% | 36% |
| | 20 | 880 | covered | possible | possible | 77% | 73% |
| | 30 | 1,330 | covered | covered | covered | possible | possible |
| | 40 | 1,770 | covered | covered | covered | covered | covered |

**Reading it:** three months builds a base only. Six months at 30 hours covers prelims. Twelve months at 30 hours covers IBPS SO IT or RRB, one at a time.

## F.7 The roadmap's main plan

**Planning assumption:** 14 hours a week from 2026-12-28, rising 30% every two months (14, 18.2, 23.7, 30.8), capped at 40 from September 2027. All 2027 dates are PROJECTIONS from the 2026 calendar.

| Exam | Projected date | Hours by then | Result against the estimate |
|---|---|---|---|
| SBI PO prelims | 2027-08-01 | 533 | Possible only if all hours go to prelims |
| IBPS PO prelims | 2027-08-22 | 611 | Same |
| IBPS SO prelims, with IT | 2027-08-29 | 638 | 119 h under the low estimate: **the weak point** |
| IBPS PO Main | 2027-10-04 | 809 | 82 h under the low estimate |
| IBPS SO Main | 2027-11-01 | 945 | Possible |
| RRB Scale I prelims | 2027-11-21 | 1,042 | Prelims covered |
| RRB Scale I Main | 2027-12-20 | 1,183 | IBPS SO IT and RRB together: possible |

- **Checkpoints:** about 242 logged hours by the end of April and 417 by the end of June. If hours stay near 14 a week, RRB Scale I becomes first and IBPS SO IT moves to 2028.
- IBPS SO IT needs the rise to reach about 24 hours a week; both targets together need about 31.

*Trace:* [TOPIC_DIFFICULTY_AND_TIME_ESTIMATES.md](TOPIC_DIFFICULTY_AND_TIME_ESTIMATES.md), [PERSONALIZED_PREPARATION_ROADMAP.md](PERSONALIZED_PREPARATION_ROADMAP.md), [data/topic_time_estimates.csv](data/topic_time_estimates.csv). No external source: INFERRED, with projected dates marked PROJECTION.

# G. Recruitment and history

## G.1 Recruitment rhythm and next dates

| Recruiter | Pattern seen (INFERRED from official dates) | Next event |
|---|---|---|
| IBPS PO and SO | Notified around 1 July, prelims late August in 2025 and 2026 | IBPS calendar expected mid-January 2027 (PROJ) |
| IBPS CSA | Opened in August | Main of cycle XVI on 2026-12-27 (VO) |
| IBPS RRB | Opened in June in 2021 to 2024, in September in 2025 and 2026 | Interview January or February 2027, allotment February or March, tentative (VO) |
| SBI PO | No fixed month: Nov 2020, Oct 2021, Sep 2022, Sep 2023, Dec 2024, Jun 2025, Jun 2026 | Not announced |
| SBI Junior Associate | Apr 2021, Sep 2022, Nov 2023, Dec 2024, Aug 2025, Aug 2026 | Not announced |
| RBI Grade B | Notified in six different months in recent cycles | Notification February, Phase I April, Phase II May-June 2027, tentative (T3 †) |
| RBI Grade A General | New in December 2026 | Exam 2027-01-18; next notification July 2027, exam September, tentative (T3 †) |
| SEBI Grade A | Irregular; IT streams appeared in 10 of 12 drives from 2015 to 2025, with recent gaps of 6 to 23 months | Not announced |
| NABARD Grade A | One a year, 2020 to 2026 | Phase I 2027-02-01 (T3 †); Phase II 2027-03-14 (T3) |
| SIDBI Grade A and B | Yearly since 2022, varying month | Exam 2026-12-27 tentative; interview February 2027 (VO) |

**Open on 2026-12-23:** RBI Grade A General (to 2026-12-24 18:00, T3 †); NABARD Grade A (to 2027-01-11, T3 †); SBI specialist adverts 32 (to 2026-12-30) and 35 (to 2026-12-31) (VO); India Post Payments Bank cyber posts (to 2026-12-25, VO); Bank of Maharashtra Scale II (to 2026-12-31, T3 †); CRNSSBL Junior Officer (to 2026-12-31, VO). OICL was due to open on 2026-12-29 (T3).

**Reported open but not:** a new SBI PO round to 2027-01-10 is false. LIC AAO 2026 is CONFLICT. SIDBI closed on 2026-12-11 and EXIM Bank on 2026-12-20. No official notice supports 2026 rounds at GIC Re or ECGC.

**Key dates of the last cycle**

| Exam | Applications | First stage | Main stage | Result |
|---|---|---|---|---|
| SBI PO 2026-27 | 2026-06-18 to 07-08 (VO) | 2026-08-01 to 02 (T3) | 2026-09-12 (VO) | Main result 2026-10-14 (VO); interviews from 2026-12-01; final pending |
| IBPS PO XVI | 2026-07-01 to 07-21 (VO) | 2026-08-22 to 23 (VO) | 2026-10-04 (VO) | Allotment January 2027, tentative (VO) |
| IBPS SO XVI | 2026-07-01 to 07-21 (VO) | 2026-08-29 (VO) | 2026-11-01 (VO) | Allotment January 2027, tentative (VO) |
| IBPS RRB XV Scale I | 2026-09-01 to 09-27 (VO, extended) | 2026-11-21 to 22 (VO) | 2026-12-20 (VO) | Allotment February-March 2027, tentative (VO) |
| SEBI Grade A 2025 | 2025-10-30 to 11-28 (VO) | 2026-01-10 (VO) | 2026-02-21 (VO) | 2026-06-23 (VO) |

## G.2 Vacancies by cycle and category

Latest count in each cycle. **Blank means not recorded, never zero.** All VERIFIED-OFFICIAL unless marked.

| Exam | Cycle | Total | UR | OBC | EWS | SC | ST |
|---|---|---|---|---|---|---|---|
| SBI PO | 2026-27 | 1,500 | 588 | 390 | 144 | 234 | 144 |
| SBI PO | 2025-26 | 541 | 203 | 135 | 50 | 80 | 73 |
| SBI PO | 2024-25 | 600 | 240 | 158 | 58 | 87 | 57 |
| SBI PO | 2023-24 | 2,000 | 810 | 540 | 200 | 300 | 150 |
| SBI PO | 2022-23 | 1,673 | 648 | 464 | 160 | 270 | 131 |
| SBI PO | 2021-22 | 2,056 | 810 | 560 | 200 | 324 | 162 |
| SBI PO | 2020-21 | 2,000 |  | 540 |  |  |  |
| IBPS PO | XVI | 7,565 | 3,017 | 2,069 | 741 | 1,161 | 577 |
| IBPS PO | XV | 5,208 | 2,204 | 1,337 |  |  |  |
| IBPS PO | XIV | 3,955 | 1,645 | 1,049 |  |  |  |
| IBPS PO | XIII | 3,049 | 1,224 | 829 |  |  |  |
| IBPS PO | XII | 6,932 | 2,799 | 1,876 |  |  |  |
| IBPS PO | XI | 4,135 | 1,600 | 1,102 |  |  |  |
| IBPS SO IT | XVI | 376 | 152 | 104 | 34 | 57 | 29 |
| IBPS SO IT | XV | 203 | 86 | 53 | 20 | 30 | 14 |
| IBPS SO IT | XIV | 170 | 72 | 45 | 16 | 25 | 12 |
| IBPS SO IT | XIII | 120 | 49 | 32 | 13 | 18 | 8 |
| IBPS SO IT | XII | 44 | 18 | 12 | 4 | 7 | 3 |
| IBPS SO IT | XI | 220 | 101 | 53 | 22 | 30 | 14 |
| IBPS SO IT | X | 20 | 9 | 5 | 2 | 3 | 1 |
| RRB Scale I, India | XV | 4,256 | 1,752 | 1,139 |  |  |  |
| RRB Scale I, India | XIV | 3,928 | 1,636 | 1,039 |  |  |  |
| RRB Scale I, India | XIII | 3,583 | 1,497 | 970 |  |  |  |
| RRB Scale I, India | XII | 2,529 | 1,075 | 640 |  |  |  |
| RRB Scale I, India | XI | 2,759 | 1,170 | 703 |  |  |  |
| RRB Scale I, Gujarat | XV | 600 | 243 | 162 | 60 | 90 | 45 |
| RRB Scale I, Gujarat | XIV | 263 |  | 71 |  |  |  |
| RRB Scale I, Gujarat | XIII | 70 |  | 19 |  |  |  |
| RRB Scale I, Gujarat | XII | 50 |  | 1 |  |  |  |
| RRB Scale I, Gujarat | XI | 100 |  | 27 |  |  |  |
| RRB Scale I, Gujarat | X | 235 |  | 63 |  |  |  |
| SEBI Grade A IT | 2025 | 22 | 9 | 5 | 2 | 4 | 2 |
| SEBI Grade A IT | 2024 | 24 | 10 | 8 | 2 | 2 | 2 |
| SEBI Grade A IT | Jul 2022 | 24 | 11 | 5 | 1 | 4 | 3 |
| SEBI Grade A IT | Jan 2022 | 14 | 5 | 2 | 1 | 3 | 3 |
| SEBI Grade A IT | 2020 | 22 | 8 | 8 | 1 | 3 | 2 |
| SEBI Grade A IT | 2018 | 8 | 4 | 2 |  | 1 | 1 |

**Other series, total/OBC**

| Post | Series |
|---|---|
| SBI Junior Associate (VO) | 2021 5,000/1,195; 2022 5,008/1,165; 2023 8,283/1,919; 2024 13,735/3,001; 2025 5,180/1,179; 2026 7,680/1,716 (Gujarat 330/89) |
| IBPS CSA (VO) | XI 7,858/1,568; XII 6,035/1,379; XIII 4,545/1,036; XIV 6,128/1,426; XV 15,701/3,566; XVI 11,663/2,863 (Gujarat 761/206) |
| RRB Office Assistant (VO) | XI 4,567/1,027; XII 5,564/1,281; XIII 5,800/1,367; XIV 8,022/1,784; XV 8,222/1,914 (Gujarat 510/137) |
| RBI Grade B General (T3 †) | 2021 270/59; 2022 238/59; 2023 222/49; 2024 66/19; 2025 83/19; 2026 40/9 |
| NABARD Grade A, all (T3) | 2021 155; 2022 161; 2023 150; 2024 102; 2025 91; 2026 158 |
| NABARD Grade A IT (T3) | 2021 15/4; 2022 25/9; 2023 40/14; 2024 16/5 or 16/1 CONFLICT; 2025 10/2; 2026 25/5 |
| SIDBI Grade A General | Mar 2022 100/24 (T3); Dec 2022 100/28 (T3); 2023 50/11; 2024 50/14; 2025 50/15; 2026 53/10 (VO) |

**Latest count for every other exam record that has one, total/OBC.** Older cycles are in the dataset.

| Exam record | Latest cycle and count |
|---|---|
| `SBI_SCO_AM_SYSTEM` | 2024-25/15: 784/211 VO |
| `SBI_SCO_IT_EXPERIENCED` | 2026-27/31: 20/2 VO |
| `SBI_CBO` | 2025-26/18: 2,050/547 VO; 2025-26/03: 2,600/697 VO |
| `SBI_APPRENTICE` | 2026-27/07: 7,150/1,672 VO |
| `SBI_CRE` | 2025-26/17: 284/73 VO |
| `IBPS_SO_AFO` | XVI: 370/100 VO |
| `IBPS_SO_RAJBHASHA` | XVI: 102/24 VO |
| `IBPS_SO_LAW` | XVI: 125/32 VO |
| `IBPS_SO_HR` | XVI: 60/15 VO |
| `IBPS_SO_MARKETING` | XVI: 10/1 VO |
| `RRB_SCALE2_GBO` | XV: 666/171 VO |
| `RRB_SCALE2_IT` | XV: 182/48 VO |
| `RRB_SCALE2_CA` | XV: 82/17 VO |
| `RRB_SCALE2_LAW` | XV: 56/13 VO |
| `RRB_SCALE2_TREASURY` | XV: 19/2 VO |
| `RRB_SCALE2_MARKETING` | XV: 16/3 VO |
| `RRB_SCALE2_AGRI` | XV: 38/8 VO |
| `RRB_SCALE3` | XV: 220/55 VO |
| `RBI_GRADE_B_DEPR` | PY 2026: 10/1 CONFLICT; PY 2026: 11 CONFLICT |
| `RBI_GRADE_B_DSIM` | PY 2026: 10/4 T3 |
| `RBI_ASSISTANT` | PY 2025: 650 T3 |
| `RBI_GRADE_A_GENERAL` | PY 2026: 40/10 T3 |
| `RBI_LATERAL` | 04/2025-26: 93 T3 |
| `RBI_YP` | 2026: 12 T3 |
| `RBI_JE` | 2026: 11 T3 |
| `NABARD_GRADE_A_GENERAL` | 2026: 80/22 T3 |
| `NABARD_GRADE_B` | 2021: 7/2 T3 |
| `NABARD_DA` | 2026: 162/26 CONFLICT; 2026: 162 CONFLICT |
| `NABARD_CONTRACT` | FSDD 2026-27: 24 T3 |
| `SIDBI_GRADE_A` | 2026: 63/12 VO |
| `SIDBI_GRADE_A_IT` | 2026: 5/1 VO |
| `SIDBI_GRADE_B` | 2026: 5/0 VO |
| `SEBI_GRADE_A` | 2025: 135 INFERRED |
| `SEBI_GRADE_A_GENERAL` | 2025: 77/19 VO |
| `SEBI_GRADE_A_LEGAL` | 2025: 20/3 VO |
| `SEBI_GRADE_A_RESEARCH` | 2025: 8/2 VO |
| `SEBI_GRADE_A_OL` | 2025: 3/0 VO |
| `SEBI_GRADE_A_ELECTRICAL` | 2025: 2/0 VO |
| `SEBI_GRADE_A_CIVIL` | 2025: 3/1 VO |
| `SEBI_YPP` | 2026: 91 VO |
| `OICL_AO` | 2026-27: 596 T3 |
| `NICL_AO` | 2026-27: 321 T3 |
| `NIACL_AO` | 2025: 550 CONFLICT; 2025: 475 CONFLICT |
| `UIIC_AO` | 2026: 225 T3 |
| `GICRE_AM` | 2026 (unsupported claim): 85 CONFLICT |
| `LIC_AAO` | 2025: 350 T3 |
| `ECGC_PO` | 2026 (unsupported claim): 75 CONFLICT |
| `AIC_MT` | 2025: 55 T3 |
| `IFSCA_GRADE_A` | 2025: 20 T3 |
| `IRDAI_AM` | 2024: 49 T3 |
| `PFRDA_GRADE_A` | 2026: 30 T3 |
| `EXIM_MT` | 2026-27: 90 T3 |
| `IPPB_SO` | 2026 cyber: 7 T3 |
| `NHB_DEPUTATION` | 2026-27: 2 T3 |
| `NABFID` | 2026: 29 CONFLICT; 2026: 25 CONFLICT |
| `IIFCL_AM` | 2026: 37 T3 |
| `IDBI_JAM` | 2026-27: 1,100 T3 |
| `NPS_TRUST_AM` | undated: 12 T3 |
| `BOM_SCALE2` | 2026-27: 500 T3 |
| `CANARA_CONTRACT` | 2026-27: 2 T3 |
| `CRNSSBL_JO` | 2026: 43 T3 |
| `BOB_IT` | 2026: 418 T3 |
| `BOI_IT` | 2026: 205 T3 |
| `UNION_IT` | 2025: 250 T3 |
| `CENTRAL_BANK_IT` | 2026: 275 T3 |
| `PSB_IT` | 2026: 46 T3 |
| `IOB_IT` | 2025: 127 T3 |
| `INDIAN_BANK_IT` | 2026: 14 T3 |
| `PNB_SO` | 2025: 350 T3 |

IBPS counts rise after the notification: PO XVI went from 6,715 to 7,565, and SO IT from 301 to 376.

## G.3 Cutoffs by cycle and category

**SEBI's are official. SBI, IBPS and RRB publish no public cutoff file, so theirs are REPORTED-T3.** `*` marks CONFLICT: other values exist in [cutoffs.csv](data/cutoffs.csv). `NF` is not found or pending; `-` is not recorded.

**SBI PO, all India (T3)**

| Cycle | Stage | UR | OBC | EWS | SC | ST |
|---|---|---|---|---|---|---|
| 2026-27 | Prelims /100 | 66.25 | 66 | 64.75 | 58.75 | 52.75 |
| 2025-26 | Prelims /100 | 66.75 | 65.5 | 64.5 | 59.25 | 51.5 |
| 2025-26 | Mains /250 | 75 | 69.5 | 75 | 62.75 | 62.51 |
| 2025-26 | Final /100 | 46.79 | 41.84 | 41.16 | 37.84 | 31.59 |
| 2024-25 | Prelims /100 | 61.75 | 60.5 | 60.25 | - | - |
| 2024-25 | Mains /250 | 87.5 | 75 | - | 75 | 75 |
| 2024-25 | Final /100 | 46.24 | 40.96 | - | - | - |
| 2023-24 | Prelims /100 | 59.25* | 59.25* | 59.25* | 53 | 47.5 |
| 2023-24 | Mains /250 | 70 | 62.25 | 70 | 57.5 | 57.5 |
| 2023-24 | Final /100 | 44.6 | 39.73 | - | 37.15 | 36.45 |
| 2022-23 | Prelims /100 | 59.5 | 58.25 | - | - | - |
| 2022-23 | Mains /250 | 88.93* | 80.96* | 84.6 | - | - |
| 2022-23 | Final /100 | 48.12 | 43.37 | - | 40.81 | 38.42 |
| 2021-22 | Prelims /100 | 63 | 61.25* | 62.75 | - | - |
| 2021-22 | Mains /250 | 94.85 | 86.54 | - | - | - |
| 2021-22 | Final /100 | 53.4 | 47.41 | 47.94 | - | - |

**IBPS PO, all India (T3)**

| Cycle | Stage | UR | OBC | EWS | SC | ST |
|---|---|---|---|---|---|---|
| XVI | Prelims /100 | 49.68 | 49.68 | 49.68 | 46.93 | 40.72 |
| XVI | Mains /225 | 75.16 | 75.16 | 75.16 | 62.98 | 44.36 |
| XV | Prelims /100 | 49.21 | 49.21 | - | 45.96 | 40.96 |
| XV | Mains /225 | 75.75 | 75.75 | 72.5 | 59 | 51.75 |
| XV | Final /100 | 46.11* | 44.04 | 43.64 | 38.53 | - |
| XIV | Prelims /100 | 48.5 | 48.5* | - | - | - |
| XIV | Mains /225 | 66.5 | 66 | - | - | - |
| XIV | Final /100 | 42.69 | 40.18 | - | - | - |
| XIII | Prelims /100 | 54.25* | 54.25 | - | - | - |
| XIII | Mains /225 | 63 | 62.25 | - | - | - |
| XIII | Final /100 | 41.13 | 38.69 | - | - | - |
| XII | Prelims /100 | 49.75 | 49.75 | - | - | - |
| XII | Mains /225 | 71.25 | 69.75 | - | - | - |
| XII | Final /100 | 43.47 | 41.38 | - | - | - |
| XI | Prelims /100 | 50.5 | 50.5 | - | - | - |
| XI | Mains /225 | 80.75 | 75.75 | - | - | - |
| XI | Final /100 | 47 | 44 | - | - | - |

**IBPS SO IT Officer, all India (T3). "Mains" is the professional knowledge total**

| Cycle | Stage | UR | OBC | EWS | SC | ST |
|---|---|---|---|---|---|---|
| XVI | Prelims /125 | 75.5 | 74.5 | 70.75 | 67.25 | 56.5 |
| XVI | Mains /100 | 43.0 | 43.0 | 39.0 | 34.0 | 32.0 |
| XV | Prelims /125 | 58.25 | 58.25 | 55.0 | 58.25 | 48.63 |
| XV | Mains /60 | 23.25 | 21.5 | 21.0 | - | - |
| XV | Final /100 | 58.67* | 50.27* | 52.67 | 42.33 | 41.67 |
| XIV | Prelims /125 | 36.0 | 36.0 | 16.75* | 36.0 | 32.63 |
| XIV | Mains /60 | 16.5 | 15.5 | 14.75 | 13.0 | 10.25 |
| XIV | Final /100 | 47.0 | 40.4 | 42.0 | 37.33 | 33.8 |
| XIII | Prelims /125 | 54.38 | 54.38 | 49.75 | 52.75 | 42.25 |
| XIII | Mains /60 | 14.75 | 13.5 | 14.0 | 9.5 | 7.75 |
| XII | Prelims /125 | 65.0 | 65.0 | 65.0 | 61.88 | 55.88 |
| XII | Mains /60 | 13.75 | 13.25 | 13.75 | 10.25 | 11.0 |
| XI | Prelims /125 | 66.38 | 66.38 | 64.5 | 66.25 | 54.63 |
| XI | Mains /60 | 10.5 | 10.25 | 9.5 | 6.25 | 6.25 |
| XI | Final /100 | 40.53 | 36.13 | 37.4 | 32.27 | 31.0 |
| X | Final /100 | 39.2 | 34.6 | 35.07 | 27.47 | 28.53 |

**IBPS RRB Officer Scale I, Gujarat (T3)**

| Cycle | Stage | UR | OBC | EWS | SC | ST |
|---|---|---|---|---|---|---|
| XV | Prelims /80 | 44.5* | NF | - | - | - |
| XIV | Prelims /80 | 39.25 | NF | - | - | - |
| XIV | Mains /200 | 59.63 | 59.63 | 59.63 | 47.31 | 47.5 |
| XIV | Final /100 | 46.7 | 44.62 | 41.88 | 40.2 | 33.75 |
| XIII | Prelims /80 | 29.25 | NF | - | - | - |
| XIII | Mains /200 | 48.88* | 48.88 | 48.88 | 48.88 | 46.44 |
| XIII | Final /100 | 42.8 | 39.82 | 38.85 | 37.88 | 33.95 |
| XII | Prelims /80 | 52.75 | NF | - | 44.25 | - |
| XII | Mains /200 | 70.88 | 70.88 | 69.69 | 70.69 | 49.63 |
| XII | Final /100 | 46 | 44.98 | 41.48 | 41.28 | 34.02 |
| XI | Prelims /80 | 55.75 | 55.75 | - | 54 | - |
| XI | Mains /200 | 82.25* | 88.63* | 88.63* | 64.44* | 88.63* |
| XI | Final /100 | 52.68* | 50.28* | 50.9* | 46.62* | 39.9* |
| X | Prelims /80 | 57.25* | 57.25 | - | - | - |
| X | Mains /200 | 81.81 | 80 | 81.81 | 67.44 | 59.06 |

**SEBI Grade A IT, all India (VERIFIED-OFFICIAL)**

| Cycle | Stage | UR | OBC | EWS | SC | ST |
|---|---|---|---|---|---|---|
| 2025 | Phase II /100 | 77 | 75.5 | 73.17 | 74.16 | 71.67 |
| 2025 | Final /100 | 79.57 | 74.986 | 73.75 | 74.439 | 73.025 |
| 2024 | Phase II /100 | 83 | 81 | 82 | 79.67 | 63 |
| 2024 | Final /100 | 81.4 | 80.55 | 78.7 | 79.7 | 80.975 |
| Jul 2022 | Phase II /100 | 85.34 | 84.67 | 85.34 | 71.33 | 57.33 |
| Jul 2022 | Final /100 | 83.36 | 80.94 | 81.39 | 79.4 | 72.87 |
| Jan 2022 | Phase II /100 | 50 | NF | NF | NF | NF |
| Jan 2022 | Final /100 | 55.78 | NF | NF | NF | NF |
| 2020 | Phase II /100 | 79.33 | 45.34 | 66.67 | 50.1 | NF |
| 2020 | Final /100 | 84.67 | 65.2 | 80 | 66.06 | NF |

**Comparability breaks**

- **SBI PO:** prelims split changed in 2024-25, Mains gained sectional minimums in 2024-25, and Mains fell from 250 to 230 marks in 2026-27. Mains and final scores do not compare across 2026-27.
- **IBPS PO:** Main has kept 225 marks, but the objective questions went from 155 to 145 (XV) to 170 (XVI).
- **IBPS SO IT:** professional knowledge entered prelims in XVI and the Mains paper went from 60 to 100 marks.
- **SEBI IT:** Phase II was a coding test in 2020, both 2022 cycles and 2024; it was multiple choice in 2025.
- **RRB XI (2022) Gujarat Mains** looks wrong: OBC, EWS and ST are all above UR. Do not use it.

**Other series, UR/OBC (T3)**

| Exam | Series |
|---|---|
| RBI Grade B, final of 375 | 2021 252.25/241.25; 2022 234.50/223; 2023 229 (conflict)/221.75; 2024 226.75/218; 2025 230.75/218; 2026 241.25/229.75 |
| RBI Grade B, Phase I of 200 | 2021 66.75/63.75; 2022 63.75/60.25; 2023 54.25/54.25; 2024 67.25/65; 2025 77.50/69 (conflict); 2026 108.75/99 |
| NABARD Grade A IT, Phase II of 200 | 2022 121.25/108.75; 2023 113.50/106.50; 2024 119.25/115; 2025 147.75/136.75 |
| SIDBI General, final of 100 | 2024 57.80/51.65; 2025 61.18/52.90 (doubtful) |
| RRB Office Assistant, Gujarat Main of 100 | 2025 58.47/54.50; 2024 60.33/57.05 |

## G.4 Applicants and competition

| Exam | Figures | Label |
|---|---|---|
| SEBI IT 2025 | 20,492 applied; 14,799 sat; 22 selected. OBC 4,886 applied; 5 selected | VO |
| SEBI IT 2024 / Jul 2022 / 2020 | Applied 11,147 / 10,534 / 25,016; selected 24 / 24 / 20 | VO |
| IBPS PO | 2021-22 5.74 lakh registered, 4.37 lakh appeared; 2022-23 6.52 and 4.61 lakh; later years NF | VO |
| IBPS CSA | 2021-22 8.49 and 5.94 lakh; 2022-23 6.59 and 4.91 lakh; later years NF | VO |
| SBI PO | About 10.27 lakh (2023-24); 8.39 lakh (2024-25); 2025-26 CONFLICT: 6.58 or 8.29 lakh | T3 |
| RBI Grade B 2026 | 1,14,260 applied, 69,915 appeared, or about 62,000 | CONFLICT |
| NABARD Grade A | 2022 60,806; 2023 74,042 or 88,289; 2024 52,920 | T3 |
| IBPS SO, RRB, SBI JA, SIDBI | None found for any cycle | NF |

Applications per vacancy are not the real odds, because many applicants do not appear or are not prepared.

## G.5 Patterns worth using (INFERRED)

- **OBC and UR bars are often equal at prelims.** The OBC margin appears later: about 5 marks of 100 in SBI PO finals, 2 to 3 in IBPS PO finals, 7 to 13 of 375 in RBI Grade B.
- PO Main cutoffs sit near a third of the marks. Accuracy matters more than attempts.
- Vacancies swing far more than cutoffs. SBI PO went from 541 to 1,500 in one year.
- The IBPS SO IT Mains cutoff rose every cycle, from 10.50 of 60 in XI to 23.25 in XV.
- Topic trends cannot be proved from the evidence held, except for RRB prelims.

*Trace:* [PREVIOUS_YEAR_ANALYSIS.md](PREVIOUS_YEAR_ANALYSIS.md), [RECRUITMENT_CALENDAR.md](RECRUITMENT_CALENDAR.md), [data/vacancies.csv](data/vacancies.csv), [data/cutoffs.csv](data/cutoffs.csv), [data/applicants.csv](data/applicants.csv), [data/calendar_events.csv](data/calendar_events.csv). Sources: SRC-0027, 0033, 0113, 0115, 0116, 0128, 0131, 0138, 0249, 0259, 0261, 0158†. Cycles as shown.

# H. OBC reservation

**An OBC claim in these recruitments needs three things together: a caste on the Central List, non-creamy-layer status, and the right certificate at the right time.** None is known for this candidate. Until they are, plan with UR rules.

## H.1 What OBC status changes

| Item | Rule | Label |
|---|---|---|
| Reserved share | 27% in open competition | T3 for the order; official vacancy tables match |
| Age | +3 years everywhere compared; at SEBI and RBI only if OBC posts exist | VO; RBI T3 |
| Attempts | SBI PO 9 against 6. RBI Grade B limits only General and EWS | VO; RBI T3 |
| Interview minimum | IBPS PO, SO and RRB officers 35% against 40% | VO |
| Degree percentage | **No relaxation** at RBI, NABARD, SIDBI or RRB Scale II | T3; VO for SIDBI, RRB |
| Fee | **No concession anywhere** | VO; RBI, NABARD T3 |
| Creamy layer | No reservation and no age relaxation: apply as General | VO |

## H.2 Creamy layer

- **Income test:** limit ₹8 lakh a year since 2017-09-01, no revision found (T3). Salary and agricultural income are left out of the income test. The test looks at three consecutive years.
- **Status test comes first:** a parent directly recruited to Group A, or both parents in Group B, normally makes a candidate creamy layer whatever the income. One Group B parent alone does not (T3).
- **Bank and PSU parents:** JMGS-I and above was treated as equal to Group A (2017 orders, T3). On 2026-03-11 the Supreme Court held that PSU or private salary alone cannot decide creamy-layer status. An order of 2026-11-06 refused to limit that to future cases. **No DoPT order putting it into effect was found.**

## H.3 Certificate windows

| Recruitment | Issued on or after | Must be held by | Label |
|---|---|---|---|
| IBPS PO, SO | 2026-04-01 | Interview | VO |
| IBPS CSA | 2026-04-01 | Document verification | VO |
| RRB XV | 2026-04-01 | Officers: interview. Assistants: verification or joining | VO |
| SBI PO 2026-27 | 2026-04-01 | Interview, no extension | VO |
| SEBI 2025 | 2025-04-01 | Document check at interview; no fallback to General | VO |
| SIDBI 2026 | 2026-04-01 | **Closing date, 2026-12-11** | VO |
| RBI Grade B 2026 | 2026-04-01 | **Closing date, 2026-05-20** | T3 |
| RBI Grade A | Not confirmed | **2026-12-24** | T3 |
| NABARD 2026 | 2026-04-01 | Produced at interview | T3 |
| RBI Assistant | NF | NF | NF |

**Safest routine (INF):** obtain a fresh central-format certificate each April, before applying anywhere.

## H.4 Gujarat points

- **Use the Central List, not Gujarat's SEBC list.** The two differ. A caste on the State list only means applying as General. The Central List for Gujarat is reported to hold 105 entries (T3).
- **Ask for the Government of India format.** Gujarat's own non-creamy-layer form, with its three-year validity, is for State purposes (T3).
- **Accepted signatories** are at Tehsildar level or above: in Gujarat the Mamlatdar or Prant officer, or through Digital Gujarat (T3). A Taluka Development Officer's signature is risky.
- **Match every spelling:** caste to the Central List, name and date of birth to Class 10 records. SIDBI requires the name to tally letter by letter (VO).
- **Ambiguous:** whether SEBI's validity-certificate clause applies to Gujarat because of the State's Act 19 of 2018. Ask SEBI in writing.

**Common rejection reasons:** State format; caste on the State list only; wrong issue date; spelling differs; no non-creamy-layer clause; wrong officer; name mismatch; wrong category entered; status changed since issue.

## H.5 Own merit and relaxation

- An OBC candidate selected on General norms does not use an OBC seat (VO, IBPS).
- **Using the age relaxation normally ties the candidate to OBC seats.** Three Supreme Court rulings of 2025 and 2026 differ in emphasis: CONFLICT. Assume OBC seats only.
- SBI allows no category change after registration. IBPS PO allowed one paid edit window (VO).

## H.6 Unresolved personal conditions

Exact caste and sub-caste; State of ordinary residence and father's native State; each parent's employer, post, group and mode of entry; family income other than salary and farming for three years; land and property; any certificate already held; date of birth; SBI PO attempts used.

*Trace:* [OBC_RESERVATION_GUIDE.md](OBC_RESERVATION_GUIDE.md); SRC-0372 (DoPT letter)†, 0383 (Gujarat Central List)†, 0387 (₹8 lakh order)†, 0392 (2025 INSC 1084)†, 0695, 0697, 0027, 0116, 0249, 0300. Cycle 2026-27. Stability C.

# I. Actual job and lifestyle comparison

**Evidence here is weaker than for exam rules.** Daily routines are INFERRED from official duty statements. Pressure and hours come from unions, reviews and forums (T4). No first-hand account was found for SEBI IT, RBI Grade B or NABARD Grade A.

## I.1 Seven roles compared

| | Banking PO | Clerk or CSA | IBPS IT Officer | RRB Officer Scale I | RBI Grade B | SEBI Grade A IT | NABARD Grade A |
|---|---|---|---|---|---|---|---|
| Setting | Branch, then any office | Branch counter | Head office, IT centre or branch | Small rural branch | RBI office | SEBI office, mostly Mumbai | Head, regional or district office |
| Core work | Authorise, serve, lend, sell, recover | Cash, service, data entry, sales support | Support, monitoring, vendors, audit; little coding (T4) | As PO, with farm loans and few colleagues | Supervision, regulation, policy, currency | Requirements, data, systems, cyber review, inspection | Refinance, project appraisal, supervision, district development |
| Customers | Constant | Constant | Mostly internal | Constant, local language | Rare | Rare | Banks, State bodies, farm groups |
| Sales targets | Yes (T4) | Some (T4) | Mostly none; branch postings differ | Yes, insurance often named (T4) | None found | None; work targets reported | None found |
| Transfers | All India; SBI takes no location requests (VO) | Within the State; SBI none across States for 5 years (VO) | All India | Within the RRB, about every 3 years (T3) | All India, every 3 to 5 years (T3) | All India; 90.9% of staff in Mumbai (VO) | All India, after about 5 years (T3) |
| Week | Second and fourth Saturday and Sundays off | Same | Same, with shifts possible | Same | Five days (T3) | Five days (T3) | Five days (T3) |
| Probation | 2 years | At least 6 months at SBI (VO); others by bank | About 2 years, by bank | 2 years (T3) | 2, up to 4 (T3) | 2, up to 3 (VO) | 2 + 1 (T3) |
| Bond | SBI ₹2 lakh for 3 years (VO); others by bank | None found | By bank | None in the notice | Not found | None in the notice | Not found |
| First promotion | About 3.5 years at SBI; 3 to 6 elsewhere (T3) | To officer: 3-6 years or 6-12, CONFLICT | As Scale I; new specialist policy | 8 or 3-4 years, CONFLICT | At least 7 years (T3) | Not published; not vacancy-based to Grade C (VO) | Not found |
| Use of IT degree | Low | Low | Medium to high | Low | Low to medium | High if posted to technology | High in IT stream |

## I.2 Work-life balance

- **Banks:** union statements claim 10 to 12 hour days (T4). Banks work the first, third and fifth Saturdays. A five-day week has been recommended by the banks' association but not approved by the government (T3).
- **RRBs:** short staffing in 3 to 5 person branches. Insurance selling pressure is reported from other States (T4).
- **SEBI:** about 200 staff protested in September 2024 over work culture; SEBI disputed the claims (T3). Exits are low: 22 of 1,105 staff left in 2025-26 (VO).
- **RBI:** no first-hand evidence. Pages praising the balance are coaching sites.

## I.3 Career paths

- **General bank officers** can compete up to top management.
- **Bank specialists:** a March 2026 policy sets a separate track; a union says some tracks stop at Scale IV or V (T3).
- **RBI:** since May 2026, promotion beyond Grade C depends on vacancies. The officers' association counts about 40 Grade D vacancies against batches of 150 to 200 (T3).
- **SEBI:** promotions from Grade A to B were 3 in 2024-25 and 126 in 2025-26 (VO), so timing is uneven.
- **Gujarat Gramin Bank** was formed on 2025-05-01 by a merger, with its head office at Vadodara and Bank of Baroda as sponsor.

## I.4 Bank IT officer against software engineer (INFERRED)

Bank IT is mainly operations, vendor management and control. A person who wants to write software should keep coding, SQL, Linux, cloud and security skills current, and watch for SBI's Assistant Manager (System) advertisement (last seen in 2024).

*Trace:* [JOB_RESPONSIBILITIES.md](JOB_RESPONSIBILITIES.md); organisation reports. Sources: SRC-0027, 0030, 0249, 0264 (SEBI Annual Report 2025-26), 0270 and secondary items in the register. As of December 2026. Stability C.

# J. Research gaps and limitations

[RESEARCH_GAPS.md](RESEARCH_GAPS.md) lists 89 numbered points. The priorities below are this file's grouping. Codes in brackets are that report's IDs.

## J.1 Critical: check before applying or deciding

| Gap | Effect | How to close |
|---|---|---|
| **Personal facts unknown:** birth date, degree status, percentage, OBC papers (section A.3) | No eligibility verdict can be completed | The candidate supplies them; keep them out of the public repository |
| RBI Grade A notice not opened (A1) | Terms are from extracts | Read the notice by hand |
| NABARD Grade A advertisement not opened (A2), pay in CONFLICT (A3) | Degree, dates and pay unconfirmed | Read the PDF before 2027-01-11 |
| OICL rules unpublished (A4) | IT posts, degree rule and age date unknown | Read the full notice due 2026-12-29 |
| OBC orders and Gujarat Central List second-hand (A5) | An OBC claim could fail | NCBC website and the taluka office |
| RRB qualification date after extension (A6) | Ambiguous between 2026-09-21 and 09-27 | Use 09-21; ask IBPS |
| RBI Grade B final-year rule (A7); LIC 2026 status (A8) | CONFLICT | The organisation's own notice |

## J.2 High: affects which exam to choose

- **All in-hand pay is INFERRED** and no payslip was found (B5). RRB pay in Gujarat is an upper case (B6). RBI Assistant gross is in CONFLICT (B4).
- **Promotion times conflict:** SBI clerk to officer (B1), RRB Scale I to II (B2). The RBI Grade B 15-year projection is too optimistic (B3).
- **IBPS SO IT has only one cycle under the new pattern** (B8).
- **Applicant counts are missing** for IBPS after 2022-23 and for RRB, SBI JA, SIDBI and IBPS SO in any year (B9). SBI PO 2025-26 is in CONFLICT (B10).
- **No first-hand duty accounts** for SEBI IT, RBI or NABARD officers (B11).
- SBI's 2024-25 PO interview list has 875 names for 600 posts, unexplained (B7).
- No one can say whether SBI will advertise Assistant Manager (System) again (B12).

## J.3 Medium and low

- **Syllabus evidence (medium):** no memory-based paper was opened and counted (C2); IBPS publishes no SO IT syllabus (C3); RBI, NABARD and SIDBI subject lists are outlines (C8).
- **Study hours (medium):** formula-based, never tested (C10); no model for NABARD, RBI Grade B, insurers (C11).
- **Cutoffs not to use as printed (medium):** SBI JA 2025 Gujarat OBC Main 60.00 (D1); RRB XI Gujarat Main (D2); NABARD General 2025 OBC final above UR (D3); NABARD IT 2025 OBC final 182 (D4); IBPS CSA Gujarat prelims fall from 77.25 to 45.25 (D5); RRB Scale II IT 2025 final (D8).
- **Other conflicts (low to medium):** 23 items, E1 to E23, on dates, vacancies and pay details, each kept with both values.
- **Missing history (low):** vacancy history of several insurers and small regulators (F10), RBI specialist syllabi (F11), NABARD Grade B after 2021 (F12), SIDBI before 2022 (F13).

## J.4 What was not read or not researched

- **Official sites not read:** RBI's careers site (CAPTCHA, not worked around) and www.rbi.org.in; www.nabard.org (timeouts); NCBC; IFSCA; the Department of Financial Services; the IBPS scorecard host; IBPS allotment lists in protected viewers; SBI marks pages behind a login; SIDBI's results list ("Access Denied"); the banks' association; several bank sites.
- **Secondary evidence:** of 874 sources, 250 were opened as official documents, 143 are official pages seen only as extracts, 477 were read only through search and 4 are copies elsewhere. Coaching sites could not be opened at all.
- **Bodies seen but not researched:** SHCIL, CCIL, HUDCO, IFCI, NCGTC, NARCL, CERSAI, J&K Bank, co-operative banks, ReBIT in detail, RBI Innovation Hub, IFTAS. Also RBI Office Attendant posts, NABARD's Young Professionals and IDBI's 2026-27 specialist posts.

## J.5 What to verify next

1. Open the RBI and NABARD notices by hand and raise labels where the text matches.
2. Read OICL's notice on 2026-12-29.
3. Add the final IBPS SO XVI and PO XVI cutoffs after the January 2027 allotment.
4. Add the IBPS 2027-28 calendar when it appears, and replace PROJECTION dates.
5. Open one full memory-based paper for each priority exam and count topics.
6. Test the pay model against one redacted payslip for each employer.

*Trace:* [RESEARCH_GAPS.md](RESEARCH_GAPS.md), [SOURCE_REGISTER.md](SOURCE_REGISTER.md), [DATA_VERIFICATION_AND_UPDATE_POLICY.md](DATA_VERIFICATION_AND_UPDATE_POLICY.md). Status on 2026-12-24.

# K. Data and repository structure

## K.1 Reports (this folder)

| File | Purpose |
|---|---|
| [MASTER_INDEX.md](MASTER_INDEX.md) | Navigation, verdict table, completeness scores |
| [EXAMINATION_ECOSYSTEM.md](EXAMINATION_ECOSYSTEM.md) | Inventory of all exams and how regular each is |
| [SBI_RESEARCH.md](SBI_RESEARCH.md), [IBPS_RESEARCH.md](IBPS_RESEARCH.md), [IBPS_RRB_RESEARCH.md](IBPS_RRB_RESEARCH.md), [RBI_RESEARCH.md](RBI_RESEARCH.md), [NABARD_RESEARCH.md](NABARD_RESEARCH.md), [SEBI_RESEARCH.md](SEBI_RESEARCH.md), [SIDBI_RESEARCH.md](SIDBI_RESEARCH.md) | Full profile of each organisation |
| [OTHER_FINANCIAL_INSTITUTIONS.md](OTHER_FINANCIAL_INSTITUTIONS.md) | Insurers, small regulators, development institutions, direct bank IT |
| [ELIGIBILITY_MASTER_DATABASE.md](ELIGIBILITY_MASTER_DATABASE.md) | Eligibility rules and verdict per exam |
| [SALARY_COMPARISON.md](SALARY_COMPARISON.md), [JOB_RESPONSIBILITIES.md](JOB_RESPONSIBILITIES.md) | Pay model; work, transfers, promotion |
| [UNIFIED_SYLLABUS.md](UNIFIED_SYLLABUS.md), [COMMON_SYLLABUS_MATRIX.md](COMMON_SYLLABUS_MATRIX.md) | Topic tree; topic-by-exam matrix |
| [TOPIC_DIFFICULTY_AND_TIME_ESTIMATES.md](TOPIC_DIFFICULTY_AND_TIME_ESTIMATES.md), [PERSONALIZED_PREPARATION_ROADMAP.md](PERSONALIZED_PREPARATION_ROADMAP.md) | Hours per topic; ranking and schedules |
| [PREVIOUS_YEAR_ANALYSIS.md](PREVIOUS_YEAR_ANALYSIS.md), [RECRUITMENT_CALENDAR.md](RECRUITMENT_CALENDAR.md) | Cutoffs and vacancies; dates |
| [OBC_RESERVATION_GUIDE.md](OBC_RESERVATION_GUIDE.md) | Central OBC rules, Gujarat practice |
| [SOURCE_REGISTER.md](SOURCE_REGISTER.md), [RESEARCH_GAPS.md](RESEARCH_GAPS.md), [DATA_VERIFICATION_AND_UPDATE_POLICY.md](DATA_VERIFICATION_AND_UPDATE_POLICY.md) | Sources; open points; upkeep rules |

**Research notes** in `research_notes/Indian banking exam intelligence/` are the raw evidence behind the reports: `00_RESEARCH_STANDARD.md` (the rules) and 12 topic notes. Where a note and a report differ, use the report.

## K.2 Datasets (`data/`)

UTF-8 CSV files. `schema.json` defines every column, allowed value and key, and `data/README.md` gives usage rules.

| File | Rows | Purpose | Primary key | Other columns |
|---|---|---|---|---|
| [exams.csv](data/exams.csv) | 87 | One row per exam or stream | exam_id | parent_exam_id, organisation, exam_name, post, regularity, employment_type, stages, merit_formula, official_page, stability_class |
| [eligibility.csv](data/eligibility.csv) | 91 | Rules per exam and cycle | exam_id, cycle | degree_rule, branch_rule, min_percent, degree_by_date, age_min, age_max, age_reference_date, obc_age_relaxation_years, attempts_ur, attempts_obc, experience_rule, language_rule, fee_obc_inr |
| [exam_stages.csv](data/exam_stages.csv) | 536 | Papers, marks, time, role | exam_id, cycle, row_no | stage, section, questions, marks, minutes, negative_marking, role |
| [vacancies.csv](data/vacancies.csv) | 404 | Counts by cycle, region, category | exam_id, cycle, region, version | cycle_year, version_date, total, ur, obc, ews, sc, st, backlog_total, backlog_obc, category_split_includes_backlog |
| [cutoffs.csv](data/cutoffs.csv) | 895 | Cutoffs and minimum marks | exam_id, cycle, region, stage, section, category, measure, variant, max_marks | cycle_year, marks, pattern_group |
| [applicants.csv](data/applicants.csv) | 265 | Applied, appeared, shortlisted, selected | exam_id, cycle, scope, metric, variant | cycle_year, value, value_type |
| [calendar_events.csv](data/calendar_events.csv) | 563 | Dates and status | exam_id, cycle, event_type, part | date_basis, start_date, end_date, period, period_end, date_precision, status |
| [salary.csv](data/salary.csv) | 274 | Basic, gross, in-hand, CTC | exam_id, item | money_type, amount_inr, amount_high_inr, period, city, as_of_date, basis, assumptions |
| [topic_exam_matrix.csv](data/topic_exam_matrix.csv) | 1,053 | Topic coverage in 13 exams | section, topic, exam_id | row_type, status |
| [sources.csv](data/sources.csv) | 874 | Every source used | source_id | claim, title, url, organisation, publication_date, recruitment_year, date_accessed, verification_label, conflict, source_type, evidence, used_in |
| [topic_time_estimates.csv](data/topic_time_estimates.csv) | 73 | Study hours, all INFERRED | section, topic | estimate_type, topic_class, difficulty_range, complexity, exam_weight, prerequisite, required_accuracy, seconds_per_question_prelims, seconds_per_question_mains, revision_class, `sound_*`, `weak_*`, `revision_h_*`, `mastery_extra_*` ranges |
| **Total** | **5,115** | | | |

Every file except `sources.csv` ends with `verification_label`, a source column (`source_url`, or `source_document` for study hours), `last_verified` and `notes`.

## K.3 Relationships

- **`exam_id` is the join key.** Load `exams.csv` first. All files except `sources.csv` and `topic_time_estimates.csv` use it.
- `parent_exam_id` links streams to three umbrella records: `NABARD_GRADE_A`, `SIDBI_GRADE_A`, `SEBI_GRADE_A`. If a stream has no row, look at its parent.
- `source_url` matches `sources.csv.url`, but it is not a strict foreign key: some rows have no single source.
- Topics match by `section` and `topic`, but names in the matrix and the hours file are not identical. A mapping table is needed.

## K.4 Rules for developers

1. **Show the label, source and `last_verified` beside every value.** Never present REPORTED-T3 as official.
2. **An empty cell means unknown or not applicable, never zero.**
3. CONFLICT rows come one per value. Show them together. Do not merge or average.
4. Compare cutoffs only inside the same `pattern_group`, `section` and `max_marks`.
5. Never compare across `money_type` in `salary.csv`.
6. In the topic matrix, `unverified` does not mean absent.
7. Read as text first (pandas: `dtype=str, keep_default_na=False`).
8. Eligibility needs user input for every unknown in section A.3. Output one of the four verdict forms, never a flat yes.
9. A new cycle is a new row. A changed vacancy count is a new `version`. A changed pattern is a new `pattern_group`. Never overwrite history.
10. Raise a label only after opening the official document.
11. Keep personal data out of this repository. It is public.

**Refresh triggers:** stability A yearly; B at each notification, corrigendum, result or cutoff; C at each DA quarter, pay settlement, budget, court ruling or DoPT order.

## K.5 Main official sources

| Document | Source ID | Address |
|---|---|---|
| SBI PO 2026-27 advertisement | SRC-0027 | <https://sbi.bank.in/documents/77530/57941/18062026_1_Detailed_Adv.2026.pdf/1f1a9532-8a2f-6e59-08a0-616d62a497b1?t=1781759726353> |
| SBI PO corrigendum | SRC-0028 | <https://sbi.bank.in/documents/77530/57941334/02072026_Corrigendum.pdf/91948119-6985-546d-92d8-b23b0ccf8f8b> |
| SBI PO Mains booklet | SRC-0032 | <https://sbi.bank.in/documents/77530/59067274/02092026SBIPOMainsEnglish.pdf> |
| SBI Junior Associate 2026 advertisement | SRC-0030 | <https://sbi.bank.in/webfiles/uploads/files_2627/08/JA_2026_Detailed_Advt_Eng.pdf> |
| SBI Assistant Manager (System) 2024-25 | SRC-0017 | <https://sbi.bank.in/documents/77530/43947057/130924-DETAIL+ADV_GITC+REGULAR_SCO_2024-25_15.pdf/0cc2be40-6407-ecdb-3099-effd169f7709?t=1726224993068> |
| IBPS calendar 2026-27 | SRC-0113 | <https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf> |
| IBPS PO XVI notification | SRC-0116 | <https://www.ibps.in/wp-content/uploads/Detailed-Notification_CRP-PO-XVI_Final_V1_30.06.2026.pdf> |
| IBPS SPL XVI notification (SO IT) | SRC-0115 | <https://www.ibps.in/wp-content/uploads/Detailed-Notification-CRP-SPL-XVI_Final_V1_30.06.2026.pdf> |
| IBPS CSA XVI notification | SRC-0120 | <https://www.ibps.in/wp-content/uploads/Notification_CRP_CSA_XVI-Final.pdf> |
| IBPS RRB XV notification, revised | SRC-0129 | <https://www.ibps.in/wp-content/uploads/CRP-RRBs-XV-notification_Revised.pdf> |
| IBPS RRB XV extension | SRC-0130 | <https://www.ibps.in/wp-content/uploads/Approved_Corrigendum-for-Extension_CRP-RRBs-XV-002.pdf> |
| SEBI Grade A 2025 advertisement | SRC-0249 | <https://www.sebi.gov.in/sebi_data/careerfiles/oct-2025/1761782417659.pdf> |
| SEBI Phase II handout | SRC-0256 | <https://www.sebi.gov.in/sebi_data/careerfiles/feb-2026/1770879184074.pdf> |
| SEBI Phase II cutoffs 2025 | SRC-0259 | <https://www.sebi.gov.in/sebi_data/careerfiles/jul-2026/1783940254981.pdf> |
| SEBI minimum final marks 2025 | SRC-0261 | <https://www.sebi.gov.in/sebi_data/careerfiles/jul-2026/1783686257568.pdf> |
| SEBI Annual Report 2025-26 | SRC-0264 | <https://www.sebi.gov.in/reports-and-statistics/publications/aug-2026/SEBI%20ANNUAL%20REPORT%202025_26.pdf> |
| SEBI pay, September 2026 | SRC-0265 | <https://www.sebi.gov.in/sebi_data/commondocs/oct-2026/Pay%20Allowances%20Sept%202026.pdf> |
| SIDBI Advt 8, 2026 | SRC-0300 | <https://www.sidbi.in/head/uploads/career_document/SIDBI_DETAILED_WEB_ADVT_ENGLISH_211126_21_11_2026.pdf> |
| Bank officer pay circular, 9th Joint Note | SRC-0015 | <https://sbi.bank.in/documents/17826/21606/050924-e-CIRCULAR+9TH+JOINT+NOTE+SALARY+REVISION+OF+OFFICERS.pdf/44a8586d-f728-aa1a-e472-d7dac62ab401?t=1725517531955> |
| Bank clerk pay circular, 12th settlement | SRC-0016 | <https://sbi.bank.in/documents/17826/21606/050924-12th+BPS+circular.pdf/00f2f26a-92a4-cdbc-0fdd-cd6f2b70c661?t=1725517722562> |
| RBI Grade B 2026 notice † | SRC-0156 | <https://opportunities.rbi.org.in/scripts/bs_viewcontent.aspx?Id=4997> |
| RBI Grade A 2026 notice † | SRC-0159 | <https://www.rbi.org.in/scripts/Bs_viewcontent.aspx?Id=5241> |
| RBI officer calendar 2027 † | SRC-0158 | <https://opportunities.rbi.org.in/downloads/Class_I_%28Officers%29_Annual_Recruitment_Calendar_2027.pdf> |
| NABARD Grade A 2026 advertisement † | SRC-0278 | <https://www.nabard.org/auth/writereaddata/CareerNotices/2144954755Final%20Advertisement%20Grade%20A%20-%202026.pdf> |
| Central OBC list for Gujarat † | SRC-0383 | <https://ncbc.nic.in/Writereaddata/cl/gujarat.pdf> |
| ₹8 lakh creamy-layer order † | SRC-0387 | <https://www.ncbc.nic.in/Writereaddata/OM8Lakha.pdf> |

† The official text was seen only as a search extract, so facts from it are REPORTED-T3.

*Trace:* [data/README.md](data/README.md), [data/schema.json](data/schema.json), [MASTER_INDEX.md](MASTER_INDEX.md), [DATA_VERIFICATION_AND_UPDATE_POLICY.md](DATA_VERIFICATION_AND_UPDATE_POLICY.md).

# L. Key findings

## L.1 Findings from evidence

1. **The IT degree meets the subject rule of all five priority exams** (VO). It is the whole merit paper only in IBPS SO IT, and two thirds of the Phase II score in SEBI IT.
2. **One core serves everything.** Quant, reasoning and English appear in all 13 mapped exams, and basic data interpretation and puzzles are named or recalled in 12.
3. **IBPS SO changed in 2026.** Professional knowledge is now tested in prelims, so older cutoffs and study plans mislead.
4. **IBPS, RRB, SBI PO and SEBI IT set no minimum percentage.** RBI Grade B, NABARD, SIDBI and most insurers ask for 60%, and RBI Grade A 55%, without OBC relaxation (VO for SIDBI; T3 for the rest).
5. **RRB Scale I is the only officer post of the five that stays in one State.** Gujarat had 600 posts in 2026, the most of any RRB (VO).
6. **SEBI IT pays most of the five and fits best, but offers few seats:** 22 posts for 20,492 applicants in 2025, with irregular notices (VO).
7. **OBC status is worth less at prelims than expected.** Bars are often equal there; the benefit appears in final selection, age and attempts (T3 cutoffs).
8. **The OBC certificate is a dated document.** SIDBI and RBI need it by the closing date, IBPS and SBI by the interview.
9. **Scale I pay is the same** for IBPS PO, IT Officer and, as reported, RRB Scale I. SBI PO starts four increments higher (VO; RRB T3).
10. **Vacancies are volatile:** SBI PO 541 to 1,500 and IBPS SO IT 20 to 376 (VO).

## L.2 Recommendations (INFERRED, conditional on the unknown facts)

| Rank | Exam | Reason |
|---|---|---|
| 1 | IBPS SO IT Officer | Yearly, no percentage bar, merit from IT alone, feeds SEBI |
| 2 | RRB Officer Scale I, Gujarat | Home State, large intake, low added study. **First if weekly hours stay near 14 or Gujarat is essential** |
| 3 | IBPS PO | Largest officer intake, shares the core |
| 4 | SBI PO | Better pay, higher bar |
| 5 | SEBI Grade A IT | Best fit and pay; **moves to first on the day a notice with IT posts appears** |
| 6 to 10 | NABARD IT; RBI Grade A; insurer IT; RBI Grade B; NABARD and SEBI General | Need 55 to 60% (SEBI General excepted) or extra subjects |
| Fallback | Clerk posts for Gujarat | Same preparation, State-tied |

**What would change the order:** a percentage below 55 removes RBI officer posts, NABARD and insurer IT; 55 to 59.99 keeps RBI Grade A only; a birth date near an age limit puts the nearest exam first; unproved OBC papers mean General rules; weak IT in the diagnostic puts RRB and IBPS PO first; an OICL notice with IT posts adds it at once.

**First actions:** collect the facts in A.3; check the caste on the Central List; take the diagnostic and one full mock; plan a fresh OBC certificate for April 2027; start DBMS, SQL and data interpretation in the first month.

## L.3 Projections (not facts)

- The 2027 cycle is assumed to repeat 2026: SBI PO and IBPS prelims in August, IBPS SO Main in early November, RRB in November and December.
- With hours rising from 14 to 40 a week, IBPS SO IT and RRB together are possible by December 2027. At a flat 14 hours neither reaches the low estimate.
- Fifteen-year pay figures use today's scales. The next settlement is due from 2027-11-01.

**No plan here guarantees selection.** Reaching an hours estimate means the syllabus is covered, not that a cutoff is met.

*Trace:* [PERSONALIZED_PREPARATION_ROADMAP.md](PERSONALIZED_PREPARATION_ROADMAP.md), [MASTER_INDEX.md](MASTER_INDEX.md), and the reports cited in sections B to K.
