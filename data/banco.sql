-- BANCO DA CLÍNICA VETERINÁRIA - SAEP

-- EXCLUIR O BANCO SE JÁ EXISTIR E CRIAR NOVO
DROP DATABASE IF EXISTS saep_db;
CREATE DATABASE saep_db;

-- UTILIZAR O BANCO
USE saep_db;

-- CRIAR AS TABELAS

-- CRIAR TABELA USUÁRIOS (FUNCIONÁRIOS DA CLÍNICA)
CREATE TABLE tb_usuarios(
    id_usuario INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL
);

-- TABELA TUTORES
CREATE TABLE tb_tutores(
    id_tutor INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    cpf VARCHAR(255) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL
);

-- TABELA PETS
CREATE TABLE tb_pets(
    id_pet INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    especie VARCHAR(50) NOT NULL,
    raca VARCHAR(50) NOT NULL,
    idade INT NOT NULL,
    id_tutor INT NOT NULL,
    -- CHAVE ESTRANGEIRA
    FOREIGN KEY (id_tutor) REFERENCES tb_tutores(id_tutor) ON DELETE CASCADE
);

-- TABELA AGENDAMENTOS
CREATE TABLE tb_agendamentos(
    id_agendamento INT PRIMARY KEY AUTO_INCREMENT,
    data_agendamento DATE NOT NULL,
    hora_agendamento TIME NOT NULL,
    servico VARCHAR(100) NOT NULL,
    id_tutor INT NOT NULL,
    id_pet INT NOT NULL,
    -- CHAVES ESTRANGEIRAS
    FOREIGN KEY (id_tutor) REFERENCES tb_tutores(id_tutor) ON DELETE CASCADE,
    FOREIGN KEY (id_pet) REFERENCES tb_pets(id_pet) ON DELETE CASCADE
);

-- INSERIR INFORMAÇÕES INICIAIS
-- usuários (login do sistema)
INSERT INTO 
    tb_usuarios(nome, email, senha)
VALUES 
    ("Ana Paula", "ana@clinica.com", "123456"),
    ("Carlos Eduardo", "carlos@clinica.com", "123456"),
    ("Beatriz Souza", "beatriz@clinica.com", "123456");

-- tutores (CPF e senha criptografados em SHA-256)
INSERT INTO 
    tb_tutores(nome, cpf, telefone, email, senha)
VALUES 
    ("Mariana Costa", SHA2("11122233344", 256), "(27) 99911-1111", "mariana@email.com", SHA2("123456", 256)),
    ("João Pereira", SHA2("22233344455", 256), "(27) 99922-2222", "joao@email.com", SHA2("123456", 256)),
    ("Fernanda Lima", SHA2("33344455566", 256), "(27) 99933-3333", "fernanda@email.com", SHA2("123456", 256));

-- pets
INSERT INTO 
    tb_pets(nome, especie, raca, idade, id_tutor)
VALUES
    ("Thor", "Cachorro", "Golden Retriever", 3, 1),
    ("Mia", "Gato", "Siamês", 2, 2),
    ("Bob", "Cachorro", "Poodle", 5, 3);

-- agendamentos
INSERT INTO 
    tb_agendamentos(data_agendamento, hora_agendamento, servico, id_tutor, id_pet)
VALUES
    ("2026-12-01", "09:00:00", "Consulta de Rotina", 1, 1),
    ("2026-12-01", "14:30:00", "Vacinação V10", 2, 2),
    ("2026-12-02", "10:00:00", "Banho e Tosa", 3, 3);

-- BUSCAR INFORMAÇÕES
SELECT * FROM tb_usuarios;
SELECT * FROM tb_tutores;
SELECT * FROM tb_pets;
SELECT * FROM tb_agendamentos;