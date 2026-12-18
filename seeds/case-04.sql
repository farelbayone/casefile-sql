CREATE TABLE vendors(id INTEGER PRIMARY KEY,vendor_name TEXT,declared_contact TEXT);
 CREATE TABLE invoices(id INTEGER PRIMARY KEY,vendor_id INTEGER,amount INTEGER,issued_at TEXT, FOREIGN KEY(vendor_id) REFERENCES vendors(id));
 CREATE TABLE employees(id INTEGER PRIMARY KEY,name TEXT,department TEXT);
 CREATE TABLE approvals(id INTEGER PRIMARY KEY,invoice_id INTEGER,employee_id INTEGER,approved_at TEXT, FOREIGN KEY(employee_id) REFERENCES employees(id), FOREIGN KEY(invoice_id) REFERENCES invoices(id));
 INSERT INTO vendors VALUES(1,'Northstar Systems',''),(2,'Cendana Office',''),(3,'Blue Peak Labs','');
 INSERT INTO invoices VALUES(1,1,14000000,'2026-08-01'),(2,1,12500000,'2026-08-09'),(3,2,2500000,'2026-08-10'),(4,3,8000000,'2026-08-11');
 INSERT INTO employees VALUES(1,'Bima Santoso','Procurement'),(2,'Nadia Putri','Finance'),(3,'Raka Pratama','IT');
 INSERT INTO approvals VALUES(1,1,1,'2026-08-02 10:00:00'),(2,2,1,'2026-08-12 17:45:00'),(3,3,2,'2026-08-11 09:00:00'),(4,4,3,'2026-08-12 11:00:00');
