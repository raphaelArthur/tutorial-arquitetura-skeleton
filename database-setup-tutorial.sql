-- ====================================================================
-- 📚 SCRIPT SQL - TUTORIAL
-- ====================================================================
-- Este script cria a tabela e insere dados de exemplo para o tutorial
-- ====================================================================

-- Criar tabela de cursos
CREATE TABLE IF NOT EXISTS tutorial_curso (
  id VARCHAR(36) PRIMARY KEY,
  nome VARCHAR(200) NOT NULL,
  descricao TEXT,
  instrutor VARCHAR(100),
  carga_horaria INTEGER,
  ativo BOOLEAN DEFAULT true
);

-- Inserir dados de exemplo
INSERT INTO tutorial_curso (id, nome, descricao, instrutor, carga_horaria, ativo) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'Introdução ao JavaScript', 'Aprenda os fundamentos da linguagem JavaScript', 'Maria Silva', 40, true),
  ('550e8400-e29b-41d4-a716-446655440002', 'TypeScript Avançado', 'Aprenda TypeScript do básico ao avançado', 'João Santos', 60, true),
  ('550e8400-e29b-41d4-a716-446655440003', 'NestJS na Prática', 'Construa APIs robustas com NestJS', 'Ana Costa', 80, true),
  ('550e8400-e29b-41d4-a716-446655440004', 'React para Iniciantes', 'Desenvolvimento frontend com React', 'Pedro Lima', 50, true),
  ('550e8400-e29b-41d4-a716-446655440005', 'Node.js Fundamentals', 'Backend com Node.js puro', 'Carlos Souza', 45, true),
  ('550e8400-e29b-41d4-a716-446655440006', 'Angular 15', 'Framework Angular para aplicações web', 'Juliana Ferreira', 70, false),
  ('550e8400-e29b-41d4-a716-446655440007', 'Vue.js 3', 'Progressive framework Vue.js', 'Roberto Alves', 55, true),
  ('550e8400-e29b-41d4-a716-446655440008', 'PostgreSQL Mastery', 'Banco de dados PostgreSQL do zero', 'Fernanda Oliveira', 65, true),
  ('550e8400-e29b-41d4-a716-446655440009', 'Docker e Kubernetes', 'Containerização e orquestração', 'Lucas Mendes', 90, true),
  ('550e8400-e29b-41d4-a716-446655440010', 'Git e GitHub', 'Controle de versão essencial', 'Patricia Rocha', 30, true),
  ('550e8400-e29b-41d4-a716-446655440011', 'Clean Architecture', 'Arquitetura de software moderna', 'Rafael Castro', 75, true),
  ('550e8400-e29b-41d4-a716-446655440012', 'Testes Automatizados', 'TDD e BDD na prática', 'Marina Cardoso', 50, true),
  ('550e8400-e29b-41d4-a716-446655440013', 'GraphQL API', 'APIs modernas com GraphQL', 'Bruno Martins', 60, false),
  ('550e8400-e29b-41d4-a716-446655440014', 'Redis Cache', 'Cache distribuído com Redis', 'Larissa Pinto', 35, true),
  ('550e8400-e29b-41d4-a716-446655440015', 'Microservices', 'Arquitetura de microserviços', 'Diego Barros', 100, true);

-- Verificar inserção
SELECT * FROM tutorial_curso;




