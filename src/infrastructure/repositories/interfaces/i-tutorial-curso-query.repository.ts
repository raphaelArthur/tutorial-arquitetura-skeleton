/**
 * ====================================================================
 * 📚 TUTORIAL - PASSO 4: INTERFACE DO REPOSITORY (Port/Porta)
 * ====================================================================
 *
 * O QUE É: Uma interface (contrato) que define QUAIS operações
 * de banco de dados são possíveis, MAS NÃO implementa como fazer.
 *
 * QUANDO USAR: Sempre! Isso é o "Port" da Arquitetura Hexagonal.
 *
 * POR QUÊ: Separar a interface da implementação permite:
 * 1. Trocar o banco de dados facilmente (TypeORM → Prisma)
 * 2. Criar mocks para testes
 * 3. Seguir o princípio da Inversão de Dependência (SOLID)
 *
 * PADRÃO DE NOMENCLATURA:
 * - Interface: ITutorialCursoQueryRepository
 * - Implementação: TutorialCursoQueryRepository
 *
 * ====================================================================
 */

import { FilterCursoDto } from '@domains/tutorial/dtos/filter-curso.dto';
import {
  CursoResponseDto,
  PaginatedCursoResponseDto,
} from '@domains/tutorial/dtos/curso-response.dto';

/**
 * Interface que define as operações de CONSULTA para cursos.
 *
 * IMPORTANTE: É "QueryRepository" porque é READ-ONLY!
 *
 * Se fosse um sistema CRUD, teríamos:
 * - save(curso): Promise<Curso>
 * - update(id, curso): Promise<Curso>
 * - delete(id): Promise<void>
 *
 * Mas como é Analytics/Read-only, só temos métodos de LEITURA:
 * - findAll()
 * - findById()
 * - count()
 */
export interface ITutorialCursoQueryRepository {
  /**
   * Busca cursos com filtros e paginação.
   *
   * @param filters - Filtros aplicados pelo usuário
   * @returns Lista paginada de cursos
   *
   * EXEMPLO DE USO:
   * const result = await repository.findAll({
   *   nome: 'Javascript',
   *   ativo: true,
   *   page: 1,
   *   limit: 20,
   * });
   */
  findAll(filters: FilterCursoDto): Promise<PaginatedCursoResponseDto>;

  /**
   * Busca um curso específico pelo ID.
   *
   * @param id - ID do curso
   * @returns Curso encontrado ou null se não existir
   *
   * EXEMPLO DE USO:
   * const curso = await repository.findById('550e8400-e29b-41d4-a716-446655440000');
   * if (!curso) {
   *   throw new NotFoundException('Curso não encontrado');
   * }
   */
  findById(id: string): Promise<CursoResponseDto | null>;

  /**
   * Conta quantos cursos existem (com ou sem filtros).
   *
   * @param filters - Filtros opcionais
   * @returns Total de registros
   *
   * EXEMPLO DE USO:
   * const total = await repository.count({ ativo: true });
   * console.log(`Total de cursos ativos: ${total}`);
   */
  count(filters?: Partial<FilterCursoDto>): Promise<number>;

  // ============================================================
  // 💡 DICAS IMPORTANTES:
  // ============================================================
  // ✅ Métodos retornam PROMISE (operações assíncronas)
  // ✅ Use DTOs como tipos de entrada/saída
  // ✅ Métodos de busca podem retornar "null" se não encontrar
  // ✅ Documente cada método com JSDoc
  // ✅ Em sistema READ-ONLY: apenas findAll, findById, count
  //
  // ❌ NÃO coloque lógica de negócio na interface
  // ❌ NÃO use "any" como tipo
  // ❌ NÃO misture operações de leitura e escrita
  // ============================================================
}
