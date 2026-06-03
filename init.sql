CREATE DATABASE IF NOT EXISTS blogg;
USE blogg;

CREATE TABLE IF NOT EXISTS inlagg (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titel VARCHAR(255) NOT NULL,
  innehall TEXT NOT NULL,
  skapad TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO inlagg (titel, innehall) VALUES
('Välkommen till min blogg!', 'Detta är mitt första inlägg. Bloggen körs i Docker!'),
('Docker är coolt', 'Jag lär mig hur man kör applikationer i containers.');

