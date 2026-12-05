SET NAMES utf8mb4;

DROP DATABASE IF EXISTS anjosdolar;

CREATE DATABASE anjosdolar
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE anjosdolar;

CREATE TABLE voluntario (
    id_voluntario INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    telefone VARCHAR(20) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    disponibilidade VARCHAR(20),
    data_cadastro DATE NOT NULL,
    possui_veiculo BOOLEAN DEFAULT TRUE
);

CREATE TABLE assistido (
    id_assistido INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(200) NOT NULL,
    localizacao VARCHAR(150) NOT NULL,
    tamanho VARCHAR(10),
    prioridade ENUM('baixa', 'media', 'alta') DEFAULT 'media',
    restricao_alimentar VARCHAR(100)
);

CREATE TABLE escala (
    id_escala INT AUTO_INCREMENT PRIMARY KEY,
    data_acao DATE NOT NULL,
    turno VARCHAR(20) NOT NULL,
    rota VARCHAR(100) NOT NULL,
    id_voluntario INT,
    data_entrega DATE,
    data_criacao TIMESTAMP NOT NULL,
    FOREIGN KEY (id_voluntario)
        REFERENCES voluntario(id_voluntario)
);

CREATE TABLE doador (
    id_doador INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    telefone VARCHAR(20),
    email VARCHAR(100),
    data_cadastro DATE NOT NULL
);

CREATE TABLE doacao (
    id_doacao INT AUTO_INCREMENT PRIMARY KEY,
    categoria VARCHAR(50) NOT NULL,
    quantidade INT NOT NULL,
    data_entrada DATE NOT NULL,
    prioridade ENUM('baixa', 'media', 'alta') DEFAULT 'media',
    validade DATE,
    id_doador INT NOT NULL,
    observacao VARCHAR(255),
    FOREIGN KEY (id_doador)
        REFERENCES doador(id_doador)
);

CREATE TABLE estoque (
    id_estoque INT AUTO_INCREMENT PRIMARY KEY,
    id_doacao INT,
    saldo_atual INT NOT NULL,
    data_saida DATE,
    FOREIGN KEY (id_doacao)
        REFERENCES doacao(id_doacao)
);

CREATE TABLE item_doacao (
    id_item_doacao INT AUTO_INCREMENT PRIMARY KEY,
    id_doacao INT NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    quantidade INT NOT NULL,
    prioridade ENUM('baixa', 'media', 'alta') DEFAULT 'media',
    validade DATE,
    FOREIGN KEY (id_doacao)
        REFERENCES doacao(id_doacao)
);

CREATE TABLE atendimento (
    id_atendimento INT AUTO_INCREMENT PRIMARY KEY,
    id_escala INT,
    id_assistido INT,
    data_atendimento DATE NOT NULL,
    prioridade ENUM('baixa', 'media', 'alta') DEFAULT 'media',
    FOREIGN KEY (id_escala)
        REFERENCES escala(id_escala),
    FOREIGN KEY (id_assistido)
        REFERENCES assistido(id_assistido)
);
