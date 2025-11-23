/**
 * ====================================================================
 * 📚 TUTORIAL - PASSO 1: ENTITY (Camada de Infraestrutura)
 * ====================================================================
 *
 * O QUE É: Uma Entity representa a estrutura de uma tabela do banco de dados.
 *
 * QUANDO USAR: Para mapear tabelas existentes no PostgreSQL.
 *
 * IMPORTANTE: Em um sistema READ-ONLY, esta classe é apenas um "mapa"
 * da tabela. NÃO colocamos regras de negócio aqui!
 *
 * DECORATORS PRINCIPAIS:
 * - @Entity('nome_tabela'): Define qual tabela do banco esta classe representa
 * - @PrimaryColumn(): Define a coluna que é chave primária
 * - @Column({ name: 'nome_coluna' }): Mapeia uma coluna da tabela
 * - @OneToMany/@ManyToOne: Define relacionamentos entre tabelas
 *
 * ====================================================================
 */

import { Entity, Column, PrimaryColumn } from 'typeorm';

/**
 * Entity que representa a tabela "tutorial_curso" no banco de dados.
 *
 * ATENÇÃO: Esta tabela precisa existir no banco! Se não existir,
 * você pode criá-la com o seguinte SQL:
 *
 * CREATE TABLE tutorial_curso (
 *   id VARCHAR(36) PRIMARY KEY,
 *   nome VARCHAR(200) NOT NULL,
 *   descricao TEXT,
 *   instrutor VARCHAR(100),
 *   carga_horaria INTEGER,
 *   ativo BOOLEAN DEFAULT true
 * );
 */
@Entity('tutorial_curso') // ← Nome da tabela no banco de dados
export class TutorialCursoEntity {
  /**
   * Chave primária da tabela
   *
   * @PrimaryColumn() indica que este é o ID único de cada registro
   */
  @PrimaryColumn()
  id: string;

  /**
   * Nome do curso
   *
   * DICA: Se o nome da coluna no banco for diferente do nome da
   * propriedade, use: @Column({ name: 'nome_no_banco' })
   */
  @Column({ length: 200 })
  nome: string;

  /**
   * Descrição detalhada do curso
   *
   * DICA: Para campos de texto longo, use: type: 'text'
   */
  @Column({ type: 'text', nullable: true })
  descricao: string;

  /**
   * Nome do instrutor responsável
   */
  @Column({ length: 100, nullable: true })
  instrutor: string;

  /**
   * Carga horária em horas
   *
   * IMPORTANTE: Sempre use snake_case no banco ({ name: 'carga_horaria' })
   * mas camelCase no TypeScript (cargaHoraria)
   */
  @Column({ name: 'carga_horaria', type: 'integer', nullable: true })
  cargaHoraria: number;

  /**
   * Indica se o curso está ativo
   */
  @Column({ type: 'boolean', default: true })
  ativo: boolean;

  // ============================================================
  // ❌ O QUE NÃO FAZER EM UMA ENTITY READ-ONLY:
  // ============================================================
  // ❌ NÃO adicione métodos de negócio aqui
  // ❌ NÃO adicione validações aqui
  // ❌ NÃO adicione cálculos aqui
  //
  // ✅ A Entity é APENAS um mapeamento da tabela!
  // ✅ Lógica de negócio vai nos Services (Use Cases)
  // ✅ Validações vão nos DTOs
  // ============================================================
}
