/**
 * ====================================================================
 * 📚 TUTORIAL - PASSO 2: DTO DE FILTRO (Camada de Domínio)
 * ====================================================================
 *
 * O QUE É: Um DTO (Data Transfer Object) é um objeto que define
 * quais dados podem ser enviados/recebidos pela API.
 *
 * QUANDO USAR: Para receber parâmetros de busca/filtro do usuário.
 *
 * DECORATORS PRINCIPAIS:
 * - @ApiPropertyOptional(): Documenta no Swagger (campo opcional)
 * - @IsOptional(): Permite que o campo seja vazio
 * - @IsString(): Valida que o valor é uma string
 * - @IsInt(): Valida que o valor é um número inteiro
 * - @Min() / @Max(): Define valores mínimos/máximos
 * - @Type(() => Number): Converte string para número
 *
 * ====================================================================
 */

import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsBoolean, IsInt, Min, Max } from 'class-validator';
import { Type, Transform } from 'class-transformer';

/**
 * DTO para filtrar cursos na consulta.
 *
 * COMO FUNCIONA:
 * Quando o usuário faz uma requisição GET, ele pode passar parâmetros:
 * GET /api/v1/tutorial/cursos?nome=Javascript&ativo=true&page=1
 *
 * Este DTO recebe e valida esses parâmetros automaticamente!
 */
export class FilterCursoDto {
  // ============================================================
  // FILTROS ESPECÍFICOS DO NEGÓCIO
  // ============================================================

  /**
   * Filtrar por nome do curso (busca parcial - LIKE '%nome%')
   *
   * Exemplo: ?nome=Javascript
   * Vai buscar cursos que contenham "Javascript" no nome
   */
  @ApiPropertyOptional({
    description: 'Nome do curso (busca parcial)',
    example: 'Javascript',
  })
  @IsOptional() // ← Permite que o campo seja vazio
  @IsString() // ← Valida que é uma string
  nome?: string;

  /**
   * Filtrar por instrutor
   *
   * Exemplo: ?instrutor=Maria
   */
  @ApiPropertyOptional({
    description: 'Nome do instrutor',
    example: 'Maria Silva',
  })
  @IsOptional()
  @IsString()
  instrutor?: string;

  /**
   * Filtrar apenas cursos ativos ou inativos
   *
   * Exemplo: ?ativo=true
   *
   * DICA: Para booleanos em query params, use Transform
   * porque vem como string da URL
   */
  @ApiPropertyOptional({
    description: 'Filtrar por cursos ativos/inativos',
    example: true,
  })
  @IsOptional()
  @Transform(({ value }) => {
    // Converte string 'true'/'false' para boolean
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  @IsBoolean()
  ativo?: boolean;

  // ============================================================
  // PAGINAÇÃO (Sempre incluir em consultas!)
  // ============================================================

  /**
   * Número da página (começa em 1)
   *
   * Exemplo: ?page=2
   *
   * DICA: Sempre coloque valor padrão = 1
   */
  @ApiPropertyOptional({
    description: 'Número da página',
    example: 1,
    minimum: 1,
    default: 1,
  })
  @IsOptional()
  @Type(() => Number) // ← Converte string '1' para number 1
  @IsInt()
  @Min(1)
  page: number = 1;

  /**
   * Quantidade de registros por página
   *
   * Exemplo: ?limit=20
   *
   * IMPORTANTE: Sempre defina um limite máximo (aqui é 100)
   * para evitar que alguém peça 999999 registros de uma vez!
   */
  @ApiPropertyOptional({
    description: 'Registros por página',
    example: 20,
    minimum: 1,
    maximum: 100,
    default: 20,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100) // ← Limite máximo: 100 registros por página
  limit: number = 20;

  // ============================================================
  // ORDENAÇÃO
  // ============================================================

  /**
   * Campo para ordenar os resultados
   *
   * Exemplo: ?orderBy=nome
   */
  @ApiPropertyOptional({
    description: 'Campo para ordenação',
    example: 'nome',
    default: 'nome',
  })
  @IsOptional()
  @IsString()
  orderBy?: string = 'nome';

  /**
   * Direção da ordenação (crescente ou decrescente)
   *
   * Exemplo: ?order=DESC
   */
  @ApiPropertyOptional({
    description: 'Direção da ordenação',
    enum: ['ASC', 'DESC'],
    example: 'ASC',
    default: 'ASC',
  })
  @IsOptional()
  @IsString()
  order?: 'ASC' | 'DESC' = 'ASC';

  // ============================================================
  // 💡 DICAS IMPORTANTES:
  // ============================================================
  // ✅ Sempre use @IsOptional() em filtros (são opcionais!)
  // ✅ Sempre use @Type(() => Number) para números em query params
  // ✅ Sempre defina valores padrão (page = 1, limit = 20)
  // ✅ Sempre use @Min() e @Max() para limitar valores
  // ✅ Documente no Swagger com @ApiPropertyOptional()
  // ============================================================
}
