-- SQLite queries after loading data.csv via analyze.py
SELECT department AS segment,
  count(*) bookings,
  sum(no_show) missed,
  round(100.0*avg(no_show),1) missed_pct,
  round(avg(wait_min),1) avg_wait
FROM events GROUP BY 1 ORDER BY 1;

SELECT substr(day,1,7) AS segment,
  count(*) bookings,
  sum(no_show) missed,
  round(100.0*avg(no_show),1) missed_pct,
  round(avg(wait_min),1) avg_wait
FROM events GROUP BY 1 ORDER BY 1;

SELECT shift AS segment,
  count(*) bookings,
  sum(no_show) missed,
  round(100.0*avg(no_show),1) missed_pct,
  round(avg(wait_min),1) avg_wait
FROM events GROUP BY 1 ORDER BY 1;

