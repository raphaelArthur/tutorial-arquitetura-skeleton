/**
 * ====================================================================
 * 📚 TUTORIAL - PASSO 6B: OUTRO QUERY SERVICE (Exemplo adicional)
 * ====================================================================
 *
 * Este é um segundo exemplo de Query Service, mostrando como
 * buscar um único registro (por ID).
 *
 * ====================================================================
 */

import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { ITutorialCursoQueryRepository } from '@infrastructure/repositories/interfaces/i-tutorial-curso-query.repository';
import { CursoResponseDto } from '../dtos/curso-response.dto';

/**
 * Use Case: Buscar um curso específico por ID.
 */
@Injectable()
export class GetCursoByIdQuery {
  constructor(
    @Inject('ITutorialCursoQueryRepository')
    private readonly repository: ITutorialCursoQueryRepository,
  ) {}

  /**
   * Busca um curso por ID.
   *
   * @param id - ID do curso
   * @returns Curso encontrado
   * @throws NotFoundException se o curso não existir
   */
  async execute(id: string): Promise<CursoResponseDto> {
    // Buscar no repository
    const curso = await this.repository.findById(id);

    // Validação de negócio: curso deve existir!
    if (!curso) {
      throw new NotFoundException(`Curso com ID "${id}" não encontrado`);
    }

    // Retornar curso
    return curso;
  }

  // ============================================================
  // 💡 DIFERENÇAS ENTRE FIND_ALL E FIND_BY_ID:
  // ============================================================
  // FindAll:
  // - Retorna lista (array)
  // - Usa paginação
  // - Aceita filtros
  // - Retorna PaginatedResponseDto
  //
  // FindById:
  // - Retorna 1 registro (object)
  // - Sem paginação
  // - Sem filtros (apenas ID)
  // - Retorna ResponseDto
  // - Lança exceção se não encontrar
  // ============================================================
}
