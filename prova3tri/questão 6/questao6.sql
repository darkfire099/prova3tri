CREATE DATABASE oficinas;
USE oficinas;

CREATE TABLE oficina (
    id INT PRIMARY KEY,
    nome varchar(80),
    turno varchar(20),
    inscritos int
);

INSERT INTO oficina (id, nome, turno, inscritos) VALUES
(1, 'Robótica', 'manhã', 20),
(2, 'Python', 'tarde', 30);

SELECT * FROM oficina;
SELECT * FROM oficina ORDER BY inscritos DESC;