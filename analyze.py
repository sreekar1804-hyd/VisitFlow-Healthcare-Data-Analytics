import csv, sqlite3
from pathlib import Path
base = Path(__file__).parent
db = sqlite3.connect(':memory:')
with (base/'data.csv').open() as f:
    reader = csv.reader(f)
    fields = next(reader)
    rows = [[v or None for v in row] for row in reader]
assert len(rows) == len({row[0] for row in rows}) == 3600
db.execute('CREATE TABLE events (id INTEGER PRIMARY KEY,day TEXT,department TEXT,shift TEXT,no_show INTEGER,wait_min INTEGER)')
db.executemany('INSERT INTO events VALUES (?,?,?,?,?,?)',rows)
assert not db.execute('SELECT 1 FROM events WHERE no_show NOT IN (0,1) OR (wait_min IS NULL) != no_show OR wait_min < 0').fetchone()
for query in (base/'analysis.sql').read_text().split(';'):
    if query.strip():
        result = db.execute(query)
        print([col[0] for col in result.description])
        for row in result:
            print(row)
