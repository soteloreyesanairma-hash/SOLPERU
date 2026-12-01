CREATE DATABASE solperu;
USE solperu;

-- (UNSIGNED NOT NULL) PARA QUE NO INGRESEN DATOS NEGATIVOS

CREATE TABLE IF NOT EXISTS procesos(
	id_proceso	INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    procesos	VARCHAR(100) 	NOT NULL,
    fecha		DATE			NOT NULL,
    estado		ENUM('HABILITADO', 'INHABILITADO')  -- PERMITE SELECCIONAR SOLAMENTE LOS VALORES ESTABLECIDOS 
    DEFAULT 'HABILITADO' -- SI NO SE ESPECIFICA EL ESTADO AL REGISTRAR UN PROCESO ENTONCES AUTOMATICAMENTE SERA HABILITADO
)ENGINE = INNODB;

CREATE TABLE IF NOT EXISTS candidatos(
	id_candidato  INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    nombre		  VARCHAR(100) 	NOT NULL,
    apellidos	  VARCHAR(200) 	NOT NULL,
	slogan 		  VARCHAR(100)	NOT NULL
)ENGINE = INNODB;

CREATE TABLE IF NOT EXISTS propuestas(
	id_propuesta  INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    id_candidato  INT  UNSIGNED NOT NULL,
    descripcion	  VARCHAR(200) 	NOT NULL,
    FOREIGN KEY (id_candidato) REFERENCES candidatos(id_candidato)
)ENGINE = INNODB;

CREATE TABLE IF NOT EXISTS trabajadores(
	id_trabajador INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    dni			  CHAR(8)		NOT NULL UNIQUE,
    nombres		  VARCHAR(100)	NOT NULL,
    apellidos	  VARCHAR(100) 	NOT NULL
)ENGINE = INNODB;

-- Tabla que permite que mas personas se puedan inscribir como candidato
CREATE TABLE IF NOT EXISTS inscripciones(
	id_inscripcion	INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    id_proceso		INT UNSIGNED NOT NULL, 
    id_candidato	INT UNSIGNED NOT NULL, 
	FOREIGN KEY (id_proceso) REFERENCES procesos(id_proceso),
    FOREIGN KEY (id_candidato) REFERENCES candidatos(id_candidato)
)ENGINE = INNODB;

CREATE TABLE IF NOT EXISTS votos(
	id_voto			INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
	id_trabajador 	INT UNSIGNED NOT NULL,
    id_proceso		INT UNSIGNED NOT NULL,
    id_candidato  	INT UNSIGNED NOT NULL,
    FOREIGN KEY (id_trabajador) REFERENCES trabajadores(id_trabajador),
    FOREIGN KEY (id_proceso) REFERENCES procesos(id_proceso),
    FOREIGN KEY (id_candidato) REFERENCES candidatos(id_candidato)
)ENGINE = INNODB;

-- INSERCCIONES DIRECTAS
-- PROCESOS
INSERT INTO procesos (procesos, fecha, estado) VALUES
('Eleccion de Alcalde', '2026-12-01', 'HABILITADO'),
('Eleccion de Director', '2026-12-02', 'INHABILITADO'),
('Eleccion de Representante', '2026-12-03', 'HABILITADO');

-- CANDIDATOS
INSERT INTO candidatos (nombre, apellidos, slogan)VALUES
('Juan', 'Perez Quispe', 'Unidos por un futuro mejor'),
('Maria', 'Lopez Huaman', 'El cambio esta en tus manos'),
('Carlos', 'Mamani Flores', 'Trabajando por todos'),

('Ana', 'Torres Ramos', 'Educacion para todos'),
('Pedro', 'Quispe Condori', 'Un futuro con oportunidades'),
('Rosa', 'Flores Huaman', 'Juntos somos mejores'),

('Luis', 'Garcia Perez', 'Compromiso y responsabilidad'),
('Lucia', 'Mendoza Rojas', 'Unidos lograremos mas'),
('Jose', 'Vargas Mamani', 'Por una mejor institucion');

-- PROPUESTAS
INSERT INTO propuestas (id_candidato, descripcion)VALUES
-- Candidato 1
(1, 'Mejorar los servicios publicos'),
(1, 'Construir espacios recreativos'),
(1, 'Promover actividades deportivas'),

-- Candidato 2
(2, 'Mejorar la seguridad ciudadana'),
(2, 'Apoyar a las familias vulnerables'),
(2, 'Organizar campañas de limpieza'),

-- Candidato 3
(3, 'Mejorar las vias de acceso'),
(3, 'Crear programas juveniles'),
(3, 'Promover el cuidado ambiental'),

-- Candidato 4
(4, 'Mejorar la infraestructura educativa'),
(4, 'Implementar bibliotecas'),
(4, 'Promover capacitaciones docentes'),

-- Candidato 5
(5, 'Entregar materiales educativos'),
(5, 'Organizar actividades culturales'),
(5, 'Mejorar los espacios de estudio'),

-- Candidato 6
(6, 'Promover becas estudiantiles'),
(6, 'Crear talleres educativos'),
(6, 'Mejorar los servicios de internet'),

-- Candidato 7
(7, 'Promover la participacion estudiantil'),
(7, 'Organizar eventos deportivos'),
(7, 'Implementar proyectos sociales'),

-- Candidato 8
(8, 'Crear programas de liderazgo'),
(8, 'Promover actividades culturales'),
(8, 'Mejorar la comunicacion institucional'),

-- Candidato 9
(9, 'Organizar campañas solidarias'),
(9, 'Promover el trabajo en equipo'),
(9, 'Desarrollar proyectos comunitarios');

-- TRABAJADORES
INSERT INTO trabajadores (dni, nombres, apellidos)VALUES
('70000001', 'Miguel', 'Quispe Ramos'),
('70000002', 'Rosa', 'Mamani Flores'),
('70000003', 'Pedro', 'Lopez Huaman'),
('70000004', 'Ana', 'Garcia Torres'),
('70000005', 'Luis', 'Perez Condori'),
('70000006', 'Maria', 'Flores Rojas'),
('70000007', 'Jose', 'Mendoza Quispe'),
('70000008', 'Lucia', 'Vargas Ramos'),
('70000009', 'Carlos', 'Torres Mamani'),
('70000010', 'Elena', 'Huaman Perez'),
('70000011', 'David', 'Condori Flores'),
('70000012', 'Julia', 'Rojas Quispe'),
('70000013', 'Mario', 'Ramos Garcia'),
('70000014', 'Carmen', 'Flores Mamani'),
('70000015', 'Jorge', 'Perez Huaman'),
('70000016', 'Patricia', 'Lopez Torres'),
('70000017', 'Fernando', 'Mamani Rojas'),
('70000018', 'Daniela', 'Quispe Flores'),
('70000019', 'Ricardo', 'Garcia Condori'),
('70000020', 'Sofia', 'Vargas Huaman'),
('70000021','Juan', 'Perez Quispe'),
('70000022','Maria', 'Lopez Huaman'),
('70000023','Carlos', 'Mamani Flores'),
('70000024','Ana', 'Torres Ramos'),
('70000025','Pedro', 'Quispe Condori'),
('70000026','Rosa', 'Flores Huaman'),
('70000027','Luis', 'Garcia Perez'),
('70000028','Lucia', 'Mendoza Rojas'),
('70000029','Jose', 'Vargas Mamani');

-- INSCRIPCIONES
INSERT INTO inscripciones (id_proceso, id_candidato)VALUES
(1, 1),
(1, 2),
(1, 3),

(2, 4),
(2, 5),
(2, 6),

(3, 7),
(3, 8),
(3, 9);

INSERT INTO votos (id_trabajador, id_proceso, id_candidato) VALUES
(1, 1, 1),
(2, 1, 2),
(3, 1, 1),
(4, 1, 2),
(5, 1, 1),
(6, 1, 2),
(7, 1, 1),
(8, 1, 2),
(9, 1, 1),
(10, 1, 2),
(11, 1, 1),
(12, 1, 2),
(13, 1, 1),
(14, 1, 2),
(15, 1, 1),
(16, 1, 2),
(17, 1, 1),
(18, 1, 2),
(19, 1, 1),
(20, 1, 2),
(21, 1, 1),
(22, 1, 2),
(23, 1, 1),
(24, 1, 2),
(25, 1, 1),
(26, 1, 2),
(27, 1, 1),
(28, 1, 2),
(29, 1, 1);

SELECT * FROM procesos;
SELECT * FROM candidatos;
SELECT * FROM propuestas;
SELECT * FROM trabajadores;
SELECT * FROM inscripciones;
SELECT * FROM votos;

SELECT 
    c.id_candidato AS ID,
    CONCAT(c.nombre, ' ', c.apellidos) AS Candidato,
    COUNT(v.id_voto) AS Cantidad_Votos
FROM candidatos c
LEFT JOIN votos v ON c.id_candidato = v.id_candidato
GROUP BY c.id_candidato, c.nombre, c.apellidos
ORDER BY c.id_candidato ASC;

-- Consulta para obtener propuestas de los candidatos y en que procesos
SELECT
    p.id_proceso AS id,
    p.procesos AS procesos,
    CONCAT(c.nombre, ' ', c.apellidos) AS candidatos,
    pr.descripcion AS propuestas
FROM procesos p
INNER JOIN inscripciones i
    ON p.id_proceso = i.id_proceso
INNER JOIN candidatos c
    ON i.id_candidato = c.id_candidato
INNER JOIN propuestas pr
    ON c.id_candidato = pr.id_candidato
ORDER BY p.id_proceso, c.id_candidato, pr.id_propuesta;