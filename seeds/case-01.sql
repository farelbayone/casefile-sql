CREATE TABLE employees(id INTEGER PRIMARY KEY,name TEXT,department TEXT,role TEXT);
 CREATE TABLE api_logs(id INTEGER PRIMARY KEY,employee_id INTEGER,source_ip TEXT,event_time TEXT,endpoint TEXT,status TEXT, FOREIGN KEY(employee_id) REFERENCES employees(id));
 INSERT INTO employees VALUES(1,'Raka Pratama','Platform','Engineer'),(2,'Nadia Putri','Finance','Analyst'),(3,'Bima Santoso','Security','Admin'),(4,'Sinta Dewi','People Ops','Manager');
 INSERT INTO api_logs VALUES(1,2,'10.0.0.8','2026-11-17 10:14:00','/v1/payroll','SUCCESS'),(2,1,'185.44.21.9','2026-11-18 02:14:09','/v1/archive/export','SUCCESS'),(3,3,'10.0.0.3','2026-11-18 02:19:11','/v1/audit','DENIED'),(4,4,'10.0.0.7','2026-11-17 16:40:00','/v1/profile','SUCCESS');
