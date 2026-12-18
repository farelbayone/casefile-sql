CREATE TABLE staff(id INTEGER PRIMARY KEY,full_name TEXT,department TEXT,employment_status TEXT);
 CREATE TABLE bank_accounts(id INTEGER PRIMARY KEY,account_name TEXT,bank TEXT);
 CREATE TABLE payroll(id INTEGER PRIMARY KEY,staff_id INTEGER,account_id INTEGER,amount INTEGER,paid_at TEXT, FOREIGN KEY(staff_id) REFERENCES staff(id), FOREIGN KEY(account_id) REFERENCES bank_accounts(id));
 INSERT INTO staff VALUES(1,'Dimas Kurnia','Operations','ACTIVE'),(2,'Maya Lestari','Finance','ACTIVE'),(3,'Arif Nugroho','Engineering','CONTRACT');
 INSERT INTO bank_accounts VALUES(1,'D Kurnia','Bank Nusantara'),(2,'M Lestari','Bank Nusantara'),(3,'PT Sinar Abadi','Bank Metro');
 INSERT INTO payroll VALUES(1,1,1,6500000,'2026-10-25 08:00:00'),(2,2,2,7200000,'2026-10-25 08:00:00'),(3,3,3,18500000,'2026-10-31 23:55:00');
