-- Voz Ativa — banco de dados (MySQL)
-- Importe no phpMyAdmin ou: mysql -u root -p < database.sql

CREATE DATABASE IF NOT EXISTS voz_ativa
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE voz_ativa;

CREATE TABLE IF NOT EXISTS users (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(120) NOT NULL,
  email         VARCHAR(190) NOT NULL UNIQUE,
  ra            VARCHAR(40)  NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  turma         VARCHAR(10)  DEFAULT 'B',
  serie         VARCHAR(20)  DEFAULT '3º ano',
  curso         VARCHAR(60)  DEFAULT '',
  periodo       VARCHAR(20)  DEFAULT '',
  interests     JSON         DEFAULT NULL,
  part          VARCHAR(20)  DEFAULT '',
  news          VARCHAR(40)  DEFAULT '',
  created_at    TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Solicitações da Central de Participação:
-- sugestões, eventos, pautas, problemas, voluntariado etc.
CREATE TABLE IF NOT EXISTS requests (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id    INT UNSIGNED NOT NULL,
  type       VARCHAR(80)  NOT NULL,
  icon       VARCHAR(30)  NOT NULL DEFAULT 'chat',
  message    VARCHAR(700) NOT NULL,
  status     ENUM('Em análise','Em andamento','Aprovada','Não aprovada')
             NOT NULL DEFAULT 'Em análise',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_requests_user FOREIGN KEY (user_id)
    REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_requests_user (user_id, created_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS polls (
  id       INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  question VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS poll_options (
  id      INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  poll_id INT UNSIGNED NOT NULL,
  label   VARCHAR(120) NOT NULL,
  CONSTRAINT fk_options_poll FOREIGN KEY (poll_id)
    REFERENCES polls(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS poll_votes (
  user_id   INT UNSIGNED NOT NULL,
  poll_id   INT UNSIGNED NOT NULL,
  option_id INT UNSIGNED NOT NULL,
  voted_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, poll_id),
  CONSTRAINT fk_votes_user FOREIGN KEY (user_id)
    REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_votes_poll FOREIGN KEY (poll_id)
    REFERENCES polls(id) ON DELETE CASCADE,
  CONSTRAINT fk_votes_option FOREIGN KEY (option_id)
    REFERENCES poll_options(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Enquetes de exemplo (mesmas exibidas no app)
INSERT INTO polls (id, question) VALUES
  (1, 'Qual evento você quer ver primeiro?'),
  (2, 'O que mais precisa melhorar?')
ON DUPLICATE KEY UPDATE question = VALUES(question);

INSERT INTO poll_options (id, poll_id, label) VALUES
  (1, 1, 'Feira cultural'),
  (2, 1, 'Campeonato'),
  (3, 1, 'Show de talentos'),
  (4, 2, 'Pátio'),
  (5, 2, 'Biblioteca'),
  (6, 2, 'Quadra')
ON DUPLICATE KEY UPDATE label = VALUES(label);
