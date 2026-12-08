-- MySQL dump (legacy, 2019)  Host: localhost  Database: portal
CREATE TABLE users (id INT, username VARCHAR(64), role VARCHAR(16));
INSERT INTO users VALUES (1,'admin','admin'),(7,'demo','user');

-- audit marker left in the dump:
-- FLAG{BACKUP_EXPOSED_2F87E6}
