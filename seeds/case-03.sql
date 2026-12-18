CREATE TABLE badge_holders(id INTEGER PRIMARY KEY,name TEXT,team TEXT);
 CREATE TABLE doors(id INTEGER PRIMARY KEY,site TEXT,door_name TEXT);
 CREATE TABLE access_events(id INTEGER PRIMARY KEY,holder_id INTEGER,door_id INTEGER,event_time TEXT,result TEXT, FOREIGN KEY(door_id) REFERENCES doors(id), FOREIGN KEY(holder_id) REFERENCES badge_holders(id));
 INSERT INTO badge_holders VALUES(1,'Laras Wibowo','Facilities'),(2,'Tio Mahendra','IT'),(3,'Nina Sari','Legal');
 INSERT INTO doors VALUES(1,'North Campus','Server Wing'),(2,'South Depot','Loading Bay'),(3,'North Campus','Main Lobby');
 INSERT INTO access_events VALUES(1,1,3,'2026-09-04 20:40:00','GRANTED'),(2,1,1,'2026-09-04 21:12:00','GRANTED'),(3,2,2,'2026-09-04 21:14:00','DENIED'),(4,3,3,'2026-09-04 18:30:00','GRANTED');
