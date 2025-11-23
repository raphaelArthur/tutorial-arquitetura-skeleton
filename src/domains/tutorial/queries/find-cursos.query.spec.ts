/**
 * ====================================================================
 * 📚 TUTORIAL - PASSO 10: TESTES UNITÁRIOS
 * ====================================================================
 *
 * O QUE É: Testes automáticos que verificam se seu código funciona.
 *
 * QUANDO USAR: SEMPRE! Testes são essenciais para:
 * - Garantir que o código funciona
 * - Prevenir regressões (bugs voltarem)
 * - Documentar o comportamento esperado
 * - Facilitar refatorações
 *
 * ESTRUTURA DE UM TESTE:
 * 1. Arrange (Preparar): Configurar dados e mocks
 * 2. Act (Agir): Executar o código que está sendo testado
 * 3. Assert (Afirmar): Verificar se o resultado é o esperado
 *
 * FRAMEWORK: Jest (já configurado no NestJS)
 *
 * ====================================================================
 */

import { Test, TestingModule } from '@nestjs/testing';
import { FindCursosQuery } from './find-cursos.query';
import { ITutorialCursoQueryRepository } from '@infrastructure/repositories/interfaces/i-tutorial-curso-query.repository';
import { FilterCursoDto } from '../dtos/filter-curso.dto';

/**
 * Suite de testes para FindCursosQuery.
 *
 * NOMENCLATURA: O arquivo de teste tem o mesmo nome do arquivo
 * sendo testado, mas com sufixo .spec.ts
 *
 * EXEMPLO:
 * - Código: find-cursos.query.ts
 * - Teste: find-cursos.query.spec.ts
 */
describe('FindCursosQuery', () => {
  // ============================================================
  // VARIÁVEIS DE TESTE
  // ============================================================
  let query: FindCursosQuery; // ← Service sendo testado
  let repository: jest.Mocked<ITutorialCursoQueryRepository>; // ← Mock do repository

  // ============================================================
  // SETUP: Executado ANTES de cada teste
  // ============================================================
  /**
   * beforeEach() executa antes de cada teste (it()).
   *
   * AQUI: Configuramos o módulo de testes e criamos mocks.
   */
  beforeEach(async () => {
    // ============================================================
    // PASSO 1: Criar mock do repository
    // ============================================================
    const mockRepository: jest.Mocked<ITutorialCursoQueryRepository> = {
      findAll: jest.fn(), // ← Função mockada
      findById: jest.fn(),
      count: jest.fn(),
    };

    // ============================================================
    // PASSO 2: Criar módulo de teste
    // ============================================================
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindCursosQuery, // ← Service que estamos testando
        {
          provide: 'ITutorialCursoQueryRepository', // ← Token
          useValue: mockRepository, // ← Usar mock ao invés da implementação real
        },
      ],
    }).compile();

    // ============================================================
    // PASSO 3: Obter instâncias
    // ============================================================
    query = module.get<FindCursosQuery>(FindCursosQuery);
    repository = module.get('ITutorialCursoQueryRepository');
  });

  // ============================================================
  // TESTE 1: Verificar se o service foi criado
  // ============================================================
  /**
   * Teste básico: O service deve ser definido (não null/undefined).
   */
  it('deve estar definido', () => {
    expect(query).toBeDefined();
  });

  // ============================================================
  // TESTE 2: Buscar cursos com sucesso
  // ============================================================
  /**
   * Cenário: Buscar cursos com filtros
   * Esperado: Retornar lista paginada
   */
  it('deve buscar cursos com filtros', async () => {
    // ============================================================
    // ARRANGE (Preparar)
    // ============================================================
    const filters: FilterCursoDto = {
      nome: 'Javascript',
      page: 1,
      limit: 20,
      orderBy: 'nome',
      order: 'ASC',
    };

    const mockResult = {
      data: [
        {
          id: '1',
          nome: 'Curso de Javascript',
          descricao: 'Aprenda Javascript',
          instrutor: 'João',
          cargaHoraria: 40,
          ativo: true,
        },
      ],
      total: 1,
      page: 1,
      limit: 20,
      totalPages: 1,
    };

    // Configurar o mock para retornar mockResult
    repository.findAll.mockResolvedValue(mockResult);

    // ============================================================
    // ACT (Agir)
    // ============================================================
    const result = await query.execute(filters);

    // ============================================================
    // ASSERT (Afirmar)
    // ============================================================
    // Verificar se o resultado está correto
    expect(result).toEqual(mockResult);

    // Verificar se o repository foi chamado com os filtros corretos
    expect(repository.findAll).toHaveBeenCalledWith(filters);

    // Verificar se foi chamado apenas 1 vez
    expect(repository.findAll).toHaveBeenCalledTimes(1);
  });

  // ============================================================
  // TESTE 3: Buscar cursos sem filtros
  // ============================================================
  it('deve buscar todos os cursos quando não há filtros', async () => {
    // ARRANGE
    const filters: FilterCursoDto = {
      page: 1,
      limit: 20,
      orderBy: 'nome',
      order: 'ASC',
    };

    const mockResult = {
      data: [],
      total: 0,
      page: 1,
      limit: 20,
      totalPages: 0,
    };

    repository.findAll.mockResolvedValue(mockResult);

    // ACT
    const result = await query.execute(filters);

    // ASSERT
    expect(result).toEqual(mockResult);
    expect(repository.findAll).toHaveBeenCalledWith(filters);
  });

  // ============================================================
  // TESTE 4: Lidar com erros
  // ============================================================
  it('deve propagar erros do repository', async () => {
    // ARRANGE
    const filters: FilterCursoDto = {
      page: 1,
      limit: 20,
      orderBy: 'nome',
      order: 'ASC',
    };

    const error = new Error('Database connection failed');
    repository.findAll.mockRejectedValue(error);

    // ACT & ASSERT
    // Espera que o erro seja lançado
    await expect(query.execute(filters)).rejects.toThrow(error);
  });

  // ============================================================
  // 💡 TIPOS DE TESTES:
  // ============================================================
  // 1. TESTES UNITÁRIOS (o que estamos fazendo aqui)
  //    - Testam uma unidade isolada (1 service)
  //    - Usam mocks para dependências
  //    - Rápidos e focados
  //
  // 2. TESTES DE INTEGRAÇÃO
  //    - Testam múltiplos componentes juntos
  //    - Podem usar banco de dados real
  //    - Mais lentos, mas mais realistas
  //
  // 3. TESTES E2E (End-to-End)
  //    - Testam a aplicação completa
  //    - Fazem requisições HTTP reais
  //    - Muito lentos, mas garantem que tudo funciona junto
  // ============================================================

  // ============================================================
  // 💡 BOAS PRÁTICAS:
  // ============================================================
  // ✅ Teste casos de sucesso E casos de erro
  // ✅ Use nomes descritivos (deve fazer X quando Y)
  // ✅ Siga o padrão Arrange-Act-Assert
  // ✅ Mantenha testes simples e focados
  // ✅ Use mocks para dependências externas
  // ✅ Teste apenas comportamentos públicos
  //
  // ❌ NÃO teste implementação interna (private methods)
  // ❌ NÃO copie e cole testes (crie helpers)
  // ❌ NÃO faça testes dependentes de ordem de execução
  // ❌ NÃO use dados reais em testes
  //
  // COMANDO PARA RODAR TESTES:
  // npm run test              ← Roda todos os testes
  // npm run test:watch        ← Roda testes automaticamente ao salvar
  // npm run test:cov          ← Roda testes e mostra cobertura
  // ============================================================
});
