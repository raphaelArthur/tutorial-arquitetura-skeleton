/**
 * ====================================================================
 * 📚 TUTORIAL - PASSO 3: DTO DE RESPOSTA (Camada de Domínio)
 * ====================================================================
 *
 * O QUE É: Define como os dados serão enviados para o usuário.
 *
 * QUANDO USAR: Para padronizar o formato da resposta da API.
 *
 * IMPORTANTE: Separar o DTO de Response do DTO de Filtro mantém
 * o código organizado e facilita manutenção.
 *
 * ====================================================================
 */

import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO que representa um curso na resposta da API.
 *
 * DIFERENÇA entre Entity e Response DTO:
 * - Entity: Estrutura da TABELA do banco (pode ter mais campos)
 * - Response DTO: O que o USUÁRIO vai receber (pode ter menos campos)
 *
 * Exemplo: Se a tabela tem "senha_hash", você NÃO quer enviar isso
 * na resposta! Então a Entity teria, mas o Response DTO não.
 */
export class CursoResponseDto {
  /**
   * ID único do curso
   */
  @ApiProperty({
    description: 'ID único do curso',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  id: string;

  /**
   * Nome do curso
   */
  @ApiProperty({
    description: 'Nome do curso',
    example: 'Introdução ao TypeScript',
  })
  nome: string;

  /**
   * Descrição detalhada
   */
  @ApiProperty({
    description: 'Descrição do curso',
    example: 'Aprenda os fundamentos do TypeScript',
    nullable: true,
  })
  descricao: string | null;

  /**
   * Nome do instrutor
   */
  @ApiProperty({
    description: 'Nome do instrutor responsável',
    example: 'Maria Silva',
    nullable: true,
  })
  instrutor: string | null;

  /**
   * Carga horária em horas
   */
  @ApiProperty({
    description: 'Carga horária em horas',
    example: 40,
    nullable: true,
  })
  cargaHoraria: number | null;

  /**
   * Status do curso
   */
  @ApiProperty({
    description: 'Indica se o curso está ativo',
    example: true,
  })
  ativo: boolean;

  // ============================================================
  // 💡 DICAS:
  // ============================================================
  // ✅ Use ApiProperty() para documentar no Swagger
  // ✅ Coloque exemplos reais nos @ApiProperty()
  // ✅ Marque campos opcionais com "nullable: true"
  // ✅ Use tipos específicos (string, number, boolean)
  // ✅ NÃO coloque validações aqui (use @IsString, etc)
  //    - Validações são para INPUT (FilterDto)
  //    - Response DTO é apenas OUTPUT (resposta)
  // ============================================================
}

/**
 * DTO para resposta paginada de cursos.
 *
 * PADRÃO: Sempre que você retornar uma LISTA, use paginação!
 *
 * Estrutura da resposta:
 * {
 *   "data": [...cursos...],
 *   "total": 150,
 *   "page": 1,
 *   "limit": 20,
 *   "totalPages": 8
 * }
 */
export class PaginatedCursoResponseDto {
  /**
   * Lista de cursos na página atual
   */
  @ApiProperty({
    description: 'Lista de cursos',
    type: [CursoResponseDto],
  })
  data: CursoResponseDto[];

  /**
   * Total de registros no banco (considerando filtros)
   */
  @ApiProperty({
    description: 'Total de registros',
    example: 150,
  })
  total: number;

  /**
   * Página atual
   */
  @ApiProperty({
    description: 'Página atual',
    example: 1,
  })
  page: number;

  /**
   * Registros por página
   */
  @ApiProperty({
    description: 'Registros por página',
    example: 20,
  })
  limit: number;

  /**
   * Total de páginas
   */
  @ApiProperty({
    description: 'Total de páginas',
    example: 8,
  })
  totalPages: number;
}
