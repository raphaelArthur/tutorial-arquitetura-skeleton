/**
 * ====================================================================
 * 📚 TUTORIAL - PASSO 8: CONTROLLER (Camada de Gateway/Entrada)
 * ====================================================================
 *
 * O QUE É: O Controller é a porta de entrada da sua aplicação.
 * Ele recebe requisições HTTP e retorna respostas HTTP.
 *
 * QUANDO USAR: Para cada recurso da API (Cursos, Usuários, etc).
 *
 * IMPORTANTE: Controllers devem ser MAGROS (thin)!
 * Eles apenas:
 * 1. Recebem a requisição
 * 2. Chamam o Use Case apropriado
 * 3. Retornam a resposta
 *
 * TODA a lógica fica nos Use Cases (Query Services)!
 *
 * DECORATORS PRINCIPAIS:
 * - @Controller('rota'): Define a rota base
 * - @Get(), @Post(), @Put(), @Delete(): Métodos HTTP
 * - @Query(): Recebe query params (?nome=teste)
 * - @Param(): Recebe path params (/:id)
 * - @Body(): Recebe body da requisição
 * - @ApiTags(): Agrupa no Swagger
 * - @ApiOperation(): Documenta endpoint no Swagger
 *
 * ====================================================================
 */

import { Controller, Get, Query, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiParam } from '@nestjs/swagger';
import { FindCursosQuery } from '@domains/tutorial/queries/find-cursos.query';
import { GetCursoByIdQuery } from '@domains/tutorial/queries/get-curso-by-id.query';
import { FilterCursoDto } from '@domains/tutorial/dtos/filter-curso.dto';
import {
  CursoResponseDto,
  PaginatedCursoResponseDto,
} from '@domains/tutorial/dtos/curso-response.dto';

/**
 * Controller de Cursos (Tutorial).
 *
 * ROTA BASE: /api/v1/tutorial/cursos
 *
 * ENDPOINTS:
 * - GET /api/v1/tutorial/cursos → Lista cursos
 * - GET /api/v1/tutorial/cursos/:id → Busca curso por ID
 */
@ApiTags('Tutorial - Cursos') // ← Grupo no Swagger
@Controller('tutorial/cursos') // ← Rota base
export class TutorialCursoController {
  /**
   * Constructor - Injeta os Use Cases.
   *
   * IMPORTANTE: Injetamos os USE CASES, não os Repositories!
   * O Controller não deve conhecer Repositories ou Banco de Dados.
   */
  constructor(
    private readonly findCursosQuery: FindCursosQuery,
    private readonly getCursoByIdQuery: GetCursoByIdQuery,
  ) {}

  // ============================================================
  // ENDPOINT 1: Listar cursos (GET /api/v1/tutorial/cursos)
  // ============================================================

  /**
   * Lista cursos com filtros e paginação.
   *
   * EXEMPLOS DE USO:
   * GET /api/v1/tutorial/cursos
   * GET /api/v1/tutorial/cursos?nome=Javascript
   * GET /api/v1/tutorial/cursos?ativo=true&page=2&limit=10
   * GET /api/v1/tutorial/cursos?instrutor=Maria&orderBy=cargaHoraria&order=DESC
   *
   * @param filters - Filtros vindos da query string
   * @returns Lista paginada de cursos
   */
  @Get() // ← Método HTTP GET
  @HttpCode(HttpStatus.OK) // ← Status 200
  @ApiOperation({
    summary: 'Listar cursos com filtros',
    description: `
      Retorna uma lista paginada de cursos.
      
      **Filtros disponíveis:**
      - nome: Busca parcial no nome do curso
      - instrutor: Busca parcial no nome do instrutor
      - ativo: true/false para filtrar ativos/inativos
      
      **Paginação:**
      - page: Número da página (padrão: 1)
      - limit: Registros por página (padrão: 20, máximo: 100)
      
      **Ordenação:**
      - orderBy: Campo para ordenar (padrão: nome)
      - order: ASC ou DESC (padrão: ASC)
    `,
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de cursos retornada com sucesso',
    type: PaginatedCursoResponseDto,
  })
  @ApiQuery({
    name: 'nome',
    required: false,
    description: 'Filtrar por nome do curso',
    example: 'Javascript',
  })
  @ApiQuery({
    name: 'instrutor',
    required: false,
    description: 'Filtrar por nome do instrutor',
    example: 'Maria Silva',
  })
  @ApiQuery({
    name: 'ativo',
    required: false,
    description: 'Filtrar cursos ativos/inativos',
    example: true,
  })
  async findAll(
    @Query() filters: FilterCursoDto, // ← Recebe query params automaticamente
  ): Promise<PaginatedCursoResponseDto> {
    // ============================================================
    // SIMPLES ASSIM!
    // O Controller apenas chama o Use Case e retorna o resultado.
    // TODA a lógica está no FindCursosQuery.
    // ============================================================
    return await this.findCursosQuery.execute(filters);
  }

  // ============================================================
  // ENDPOINT 2: Buscar curso por ID (GET /api/v1/tutorial/cursos/:id)
  // ============================================================

  /**
   * Busca um curso específico por ID.
   *
   * EXEMPLO DE USO:
   * GET /api/v1/tutorial/cursos/550e8400-e29b-41d4-a716-446655440000
   *
   * @param id - ID do curso (vem da URL)
   * @returns Curso encontrado
   * @throws NotFoundException se o curso não existir
   */
  @Get(':id') // ← :id é um parâmetro dinâmico na URL
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Buscar curso por ID',
    description: 'Retorna os dados de um curso específico.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do curso',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiResponse({
    status: 200,
    description: 'Curso encontrado',
    type: CursoResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Curso não encontrado',
  })
  async findById(@Param('id') id: string): Promise<CursoResponseDto> {
    // ============================================================
    // Também muito simples!
    // O Use Case lança NotFoundException se não encontrar.
    // ============================================================
    return await this.getCursoByIdQuery.execute(id);
  }

  // ============================================================
  // 💡 DICAS IMPORTANTES:
  // ============================================================
  // ✅ Controllers são MAGROS (thin) - apenas delegam para Use Cases
  // ✅ Use @ApiOperation() para documentar cada endpoint
  // ✅ Use @ApiResponse() para documentar possíveis respostas
  // ✅ Use DTOs para validar entrada (@Query(), @Body())
  // ✅ Use HttpCode() para definir status de sucesso
  //
  // ❌ NÃO coloque lógica de negócio no Controller
  // ❌ NÃO acesse Repository diretamente no Controller
  // ❌ NÃO faça queries SQL no Controller
  // ❌ NÃO use try/catch genérico (use Exception Filters)
  // ❌ NÃO retorne Entity diretamente (use DTO)
  //
  // ESTRUTURA DE UM ENDPOINT:
  // 1. Decorators (@Get, @ApiOperation, etc)
  // 2. Método async
  // 3. Recebe parâmetros (@Query, @Param, @Body)
  // 4. Chama Use Case
  // 5. Retorna resultado
  //
  // SIMPLES ASSIM! 🎉
  // ============================================================

  // ============================================================
  // EXEMPLOS DE OUTROS ENDPOINTS (para expandir depois):
  // ============================================================

  /**
   * Exemplo: Exportar cursos para CSV
   *
   * GET /api/v1/tutorial/cursos/export/csv
   */
  // @Get('export/csv')
  // @Header('Content-Type', 'text/csv')
  // @Header('Content-Disposition', 'attachment; filename="cursos.csv"')
  // async exportCsv(@Query() filters: FilterCursoDto): Promise<string> {
  //   return await this.exportCursosQuery.execute(filters);
  // }

  /**
   * Exemplo: Contar cursos ativos
   *
   * GET /api/v1/tutorial/cursos/count
   */
  // @Get('count')
  // async count(@Query() filters: FilterCursoDto): Promise<{ total: number }> {
  //   const total = await this.countCursosQuery.execute(filters);
  //   return { total };
  // }
}
