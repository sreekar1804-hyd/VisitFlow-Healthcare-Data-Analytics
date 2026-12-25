# VisitFlow | Clinic attendance & wait times

Where are appointments missed, and how long do attendees wait?

## Full six-month result
ENT has the longest average wait at 30 minutes. Dental has the highest missed rate at 16.6%. These problems call for different tests.

## Reproduce
Open index.html locally or on GitHub Pages. Change the quarter and filter by shifts. Click a metric to rerank the table and charts. Export downloads the matching raw records.

Run `python analyze.py` with Python 3. The script checks IDs, row count and domain rules, loads data.csv into SQLite, then runs analysis.sql for group, month and shifts comparisons. No extra packages needed. data.js mirrors the same records for offline display.

## Definitions
One row represents a scheduled appointment. A no_show value of 1 marks a missed visit. Missed rate divides missed visits by bookings. Average wait counts only attended appointments. Blank waits are excluded, never treated as zero.

AI-assisted portfolio demo by G. Sreekar Goud. All 3,600 rows are synthetic. Group differences reflect simulation assumptions and cannot establish causes or real outcomes.
