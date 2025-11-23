/**
 * ====================================================================
 * 📚 TUTORIAL - PASSO 6: QUERY SERVICE (Use Case - Camada de Domínio)
 * ====================================================================
 *
 * O QUE É: Um "Use Case" (caso de uso) que representa uma operação
 * de negócio específica.
 *
 * QUANDO USAR: Para cada operação que o usuário pode fazer.
 *
 * IMPORTANTE: Esta é a CAMADA DE NEGÓCIO (Domain Layer).
 * Aqui ficam as regras e validações do negócio!
 *
 * PADRÃO:
 * - Nomenclatura: VerboPluralQuery.ts (FindCursosQuery, GetMetricsQuery)
 * - Um arquivo = Uma responsabilidade (SRP - SOLID)
 * - Método principal: execute()
 *
 * ====================================================================
 */

import { Injectable, Inject } from '@nestjs/common';
import { ITutorialCursoQueryRepository } from '@infrastructure/repositories/interfaces/i-tutorial-curso-query.repository';
import { FilterCursoDto } from '../dtos/filter-curso.dto';
import { PaginatedCursoResponseDto } from '../dtos/curso-response.dto';

/**
 * Use Case: Buscar cursos com filtros.
 *
 * RESPONSABILIDADES:
 * 1. Validar regras de negócio (se houver)
 * 2. Chamar o repository para buscar dados
 * 3. Aplicar lógica adicional (cálculos, transformações)
 * 4. Retornar dados formatados
 *
 * IMPORTANTE: Este é um exemplo simples. Em casos mais complexos,
 * você pode ter:
 * - Validações de permissão
 * - Cálculos de métricas
 * - Agregações de múltiplas fontes
 * - Aplicação de regras de negócio
 */
@Injectable() // ← Permite injeção de dependência
export class FindCursosQuery {
  /**
   * Constructor - Injeta o repository
   *
   * IMPORTANTE: Injetamos a INTERFACE, não a implementação!
   * Isso é Inversão de Dependência (SOLID).
   *
   * @Inject() - Necessário quando injetamos uma interface
   * (porque interfaces não existem em runtime no JavaScript)
   */
  constructor(
    @Inject('ITutorialCursoQueryRepository') // ← Token de injeção
    private readonly repository: ITutorialCursoQueryRepository,
  ) {}

  /**
   * Executa o caso de uso: buscar cursos.
   *
   * PADRÃO: Sempre use o nome "execute()" para o método principal
   * de um Use Case. Isso torna o código consistente e fácil de entender.
   *
   * @param filters - Filtros aplicados pelo usuário
   * @returns Lista paginada de cursos
   */
  async execute(filters: FilterCursoDto): Promise<PaginatedCursoResponseDto> {
    // ============================================================
    // PASSO 1: Validações de negócio (se necessário)
    // ============================================================
    // Exemplo de validações que você pode adicionar:

    // Validação 1: Não permitir busca sem filtros em produção?
    // if (!filters.nome && !filters.instrutor && !filters.ativo) {
    //   throw new BadRequestException(
    //     'É necessário informar ao menos um filtro'
    //   );
    // }

    // Validação 2: Limitar page máximo?
    // if (filters.page > 1000) {
    //   throw new BadRequestException('Página máxima: 1000');
    // }

    // Validação 3: Verificar permissão do usuário?
    // if (!user.hasPermission('READ_CURSOS')) {
    //   throw new ForbiddenException('Sem permissão');
    // }

    // ============================================================
    // PASSO 2: Buscar dados através do repository
    // ============================================================
    const result = await this.repository.findAll(filters);

    // ============================================================
    // PASSO 3: Aplicar lógica adicional (se necessário)
    // ============================================================
    // Exemplo: Calcular métricas adicionais
    // result.data = result.data.map(curso => ({
    //   ...curso,
    //   duracaoDias: Math.ceil(curso.cargaHoraria / 8), // Supondo 8h/dia
    // }));

    // Exemplo: Adicionar dados complementares
    // for (const curso of result.data) {
    //   curso.totalAlunos = await this.alunoRepository.countByCurso(curso.id);
    // }

    // ============================================================
    // PASSO 4: Retornar resultado
    // ============================================================
    return result;

    // ============================================================
    // 💡 RESUMO DO FLUXO:
    // ============================================================
    // 1. Controller recebe requisição HTTP
    // 2. Controller chama este Query Service
    // 3. Query Service aplica regras de negócio
    // 4. Query Service chama Repository
    // 5. Repository acessa banco de dados
    // 6. Dados retornam por todo o caminho
    // 7. Controller envia resposta HTTP
    // ============================================================
  }

  // ============================================================
  // 💡 DICAS IMPORTANTES:
  // ============================================================
  // ✅ Use Cases têm UMA responsabilidade (SRP)
  // ✅ Use Cases NÃO acessam banco diretamente (usam Repository)
  // ✅ Use Cases podem chamar OUTROS Use Cases se necessário
  // ✅ Use Cases contêm LÓGICA DE NEGÓCIO
  // ✅ Use Cases são FÁCEIS DE TESTAR (mock do repository)
  //
  // ❌ NÃO coloque SQL no Use Case
  // ❌ NÃO acesse Entity diretamente no Use Case
  // ❌ NÃO misture múltiplas responsabilidades
  // ❌ NÃO use console.log() (use Logger do NestJS)
  //
  // EXEMPLOS DE OUTROS USE CASES:
  // - GetCursoByIdQuery: Buscar um curso específico
  // - CountCursosAtivosQuery: Contar cursos ativos
  // - GetCursosMaisPopularesQuery: Ranking de cursos
  // - ExportCursosToCSVQuery: Exportar para CSV
  // ============================================================
}
