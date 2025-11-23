/**
 * ====================================================================
 * 📚 TUTORIAL - PASSO 5: IMPLEMENTAÇÃO DO REPOSITORY (Adapter)
 * ====================================================================
 *
 * O QUE É: A implementação REAL das operações de banco de dados.
 *
 * QUANDO USAR: Para conectar a interface (Port) com o TypeORM.
 *
 * IMPORTANTE: Este é o "Adapter" da Arquitetura Hexagonal.
 * Se trocarmos TypeORM por Prisma, apenas esta classe muda!
 *
 * DECORATORS:
 * - @Injectable(): Permite injeção de dependência do NestJS
 * - @InjectRepository(): Injeta o repositório do TypeORM
 *
 * ====================================================================
 */

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TutorialCursoEntity } from '@infrastructure/database/entities/tutorial-curso.entity';
import { ITutorialCursoQueryRepository } from './interfaces/i-tutorial-curso-query.repository';
import { FilterCursoDto } from '@domains/tutorial/dtos/filter-curso.dto';
import {
  CursoResponseDto,
  PaginatedCursoResponseDto,
} from '@domains/tutorial/dtos/curso-response.dto';

/**
 * Implementação do repositório de consultas para cursos.
 *
 * RESPONSABILIDADES:
 * 1. Construir queries SQL usando TypeORM
 * 2. Aplicar filtros recebidos nos DTOs
 * 3. Converter Entity → Response DTO
 * 4. Retornar dados paginados
 */
@Injectable() // ← Permite injeção de dependência
export class TutorialCursoQueryRepository implements ITutorialCursoQueryRepository {
  /**
   * Constructor - Injeta o repositório do TypeORM
   *
   * COMO FUNCIONA:
   * O NestJS automaticamente cria uma instância de Repository<TutorialCursoEntity>
   * e injeta aqui quando precisamos.
   */
  constructor(
    @InjectRepository(TutorialCursoEntity) // ← Injeta o repositório da entity
    private readonly ormRepository: Repository<TutorialCursoEntity>,
  ) {}

  /**
   * Busca cursos com filtros e paginação.
   */
  async findAll(filters: FilterCursoDto): Promise<PaginatedCursoResponseDto> {
    // ============================================================
    // PASSO 1: Criar o QueryBuilder
    // ============================================================
    // QueryBuilder é uma forma de construir queries SQL dinamicamente
    const query = this.ormRepository
      .createQueryBuilder('curso') // 'curso' é um alias (apelido)
      .select([
        // Seleciona apenas os campos que precisamos
        'curso.id',
        'curso.nome',
        'curso.descricao',
        'curso.instrutor',
        'curso.cargaHoraria',
        'curso.ativo',
      ]);

    // ============================================================
    // PASSO 2: Aplicar filtros dinamicamente
    // ============================================================

    // Filtro por nome (busca parcial - LIKE '%nome%')
    if (filters.nome) {
      query.andWhere('curso.nome ILIKE :nome', {
        nome: `%${filters.nome}%`, // % é wildcard do SQL
      });
      // ILIKE = case-insensitive (não diferencia maiúsculas/minúsculas)
    }

    // Filtro por instrutor
    if (filters.instrutor) {
      query.andWhere('curso.instrutor ILIKE :instrutor', {
        instrutor: `%${filters.instrutor}%`,
      });
    }

    // Filtro por ativo/inativo
    if (filters.ativo !== undefined) {
      query.andWhere('curso.ativo = :ativo', { ativo: filters.ativo });
    }

    // ============================================================
    // PASSO 3: Contar total de registros (ANTES da paginação)
    // ============================================================
    const total = await query.getCount();

    // ============================================================
    // PASSO 4: Aplicar ordenação
    // ============================================================
    query.orderBy(
      `curso.${filters.orderBy}`, // Campo para ordenar
      filters.order, // ASC ou DESC
    );

    // ============================================================
    // PASSO 5: Aplicar paginação
    // ============================================================
    const skip = (filters.page - 1) * filters.limit;
    // Exemplo: página 2, limite 20 → skip = (2-1) * 20 = 20

    query.skip(skip).take(filters.limit);

    // ============================================================
    // PASSO 6: Executar query e obter resultados
    // ============================================================
    const entities = await query.getMany();

    // ============================================================
    // PASSO 7: Converter Entity → Response DTO
    // ============================================================
    const data = entities.map((entity) => this.toResponseDto(entity));

    // ============================================================
    // PASSO 8: Montar resposta paginada
    // ============================================================
    return {
      data, // Lista de cursos
      total, // Total de registros
      page: filters.page, // Página atual
      limit: filters.limit, // Registros por página
      totalPages: Math.ceil(total / filters.limit), // Total de páginas
    };
  }

  /**
   * Busca um curso específico pelo ID.
   */
  async findById(id: string): Promise<CursoResponseDto | null> {
    // ============================================================
    // MÉTODO SIMPLES: findOne()
    // ============================================================
    const entity = await this.ormRepository.findOne({
      where: { id }, // Busca por ID
    });

    // Se não encontrou, retorna null
    if (!entity) {
      return null;
    }

    // Converte Entity → Response DTO
    return this.toResponseDto(entity);
  }

  /**
   * Conta quantos cursos existem.
   */
  async count(filters?: Partial<FilterCursoDto>): Promise<number> {
    // ============================================================
    // Criar query base
    // ============================================================
    const query = this.ormRepository.createQueryBuilder('curso');

    // ============================================================
    // Aplicar filtros (se houver)
    // ============================================================
    if (filters?.nome) {
      query.andWhere('curso.nome ILIKE :nome', {
        nome: `%${filters.nome}%`,
      });
    }

    if (filters?.ativo !== undefined) {
      query.andWhere('curso.ativo = :ativo', { ativo: filters.ativo });
    }

    // ============================================================
    // Retornar contagem
    // ============================================================
    return await query.getCount();
  }

  // ============================================================
  // MÉTODO PRIVADO: Conversão Entity → DTO
  // ============================================================
  /**
   * Converte uma Entity do banco para um DTO de resposta.
   *
   * IMPORTANTE: Este método é PRIVADO (private) porque
   * só é usado internamente nesta classe.
   *
   * POR QUÊ CONVERTER?
   * - Entity pode ter campos sensíveis (senhas, tokens)
   * - DTO permite formatar dados (datas, números)
   * - DTO é o contrato da API (não queremos expor Entity)
   */
  private toResponseDto(entity: TutorialCursoEntity): CursoResponseDto {
    return {
      id: entity.id,
      nome: entity.nome,
      descricao: entity.descricao || null,
      instrutor: entity.instrutor || null,
      cargaHoraria: entity.cargaHoraria || null,
      ativo: entity.ativo,
    };
  }

  // ============================================================
  // 💡 DICAS IMPORTANTES:
  // ============================================================
  // ✅ Use QueryBuilder para queries dinâmicas
  // ✅ Use andWhere() para adicionar filtros
  // ✅ Use ILIKE para buscas case-insensitive
  // ✅ Use %nome% para busca parcial (contém)
  // ✅ Sempre aplique paginação (skip/take)
  // ✅ Converta Entity → DTO antes de retornar
  //
  // ❌ NÃO use SELECT * (selecione apenas campos necessários)
  // ❌ NÃO retorne Entity diretamente (use DTO)
  // ❌ NÃO faça queries sem paginação em produção
  // ❌ NÃO coloque lógica de negócio no Repository
  // ============================================================
}
