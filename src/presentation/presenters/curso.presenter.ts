/**
 * ====================================================================
 * 📚 TUTORIAL - PASSO 7: PRESENTER (Camada de Apresentação)
 * ====================================================================
 *
 * O QUE É: Responsável por formatar dados para diferentes formatos
 * de saída (JSON, CSV, PDF, etc).
 *
 * QUANDO USAR: Quando você precisa formatar dados de maneiras diferentes
 * dependendo de quem está consumindo a API.
 *
 * IMPORTANTE: Em sistemas simples, os Presenters podem parecer
 * desnecessários, mas eles brilham quando você precisa:
 * - Formatar datas de formas diferentes
 * - Ocultar campos sensíveis para usuários diferentes
 * - Converter para CSV, XML, PDF
 * - Adicionar campos calculados na hora
 *
 * ====================================================================
 */

import { CursoResponseDto } from '@domains/tutorial/dtos/curso-response.dto';
import { TutorialCursoEntity } from '@infrastructure/database/entities/tutorial-curso.entity';

/**
 * Presenter para formatação de cursos.
 *
 * NOTA: Neste exemplo simples, o Presenter apenas converte
 * Entity → DTO, mas em casos reais pode fazer muito mais!
 */
export class CursoPresenter {
  /**
   * Converte Entity para formato da API REST (JSON).
   *
   * QUANDO USAR: Quando retornar dados pela API HTTP.
   */
  static toApi(entity: TutorialCursoEntity): CursoResponseDto {
    return {
      id: entity.id,
      nome: entity.nome,
      descricao: entity.descricao || null,
      instrutor: entity.instrutor || null,
      cargaHoraria: entity.cargaHoraria || null,
      ativo: entity.ativo,
    };
  }

  /**
   * Converte Entity para formato CSV.
   *
   * QUANDO USAR: Quando exportar dados em CSV.
   *
   * DIFERENÇAS:
   * - Sem valores null (substitui por string vazia)
   * - Campos separados por vírgula
   * - Sem campos aninhados (tudo "flat")
   */
  static toCsv(entity: TutorialCursoEntity): string {
    return [
      entity.id,
      entity.nome,
      entity.descricao || '',
      entity.instrutor || '',
      entity.cargaHoraria || 0,
      entity.ativo ? 'Sim' : 'Não',
    ].join(',');
  }

  /**
   * Converte Entity para formato simplificado (Open Data).
   *
   * QUANDO USAR: Para APIs públicas onde você quer expor
   * menos informações.
   *
   * EXEMPLO: Omitir campo "id" em dados públicos
   */
  static toOpenData(entity: TutorialCursoEntity): Partial<CursoResponseDto> {
    return {
      nome: entity.nome,
      instrutor: entity.instrutor || null,
      cargaHoraria: entity.cargaHoraria || null,
      // Sem ID, sem descrição completa (privacidade)
    };
  }

  /**
   * Converte lista de Entities para CSV completo.
   *
   * QUANDO USAR: Para gerar arquivo CSV completo com header.
   */
  static toFullCsv(entities: TutorialCursoEntity[]): string {
    const header = 'ID,Nome,Descrição,Instrutor,Carga Horária,Ativo';
    const rows = entities.map((entity) => this.toCsv(entity));
    return [header, ...rows].join('\n');
  }

  // ============================================================
  // EXEMPLOS DE FORMATAÇÕES AVANÇADAS:
  // ============================================================

  /**
   * Exemplo: Formatar com campos calculados
   */
  static toApiWithCalculations(entity: TutorialCursoEntity): any {
    const base = this.toApi(entity);

    return {
      ...base,
      // Adicionar campo calculado
      duracaoDias: entity.cargaHoraria
        ? Math.ceil(entity.cargaHoraria / 8) // 8h por dia
        : null,
      // Adicionar campo de status amigável
      statusTexto: entity.ativo ? 'Curso Ativo' : 'Curso Inativo',
      // Formatar carga horária com unidade
      cargaHorariaTexto: entity.cargaHoraria ? `${entity.cargaHoraria}h` : 'Não informado',
    };
  }

  // ============================================================
  // 💡 DICAS IMPORTANTES:
  // ============================================================
  // ✅ Use Presenters para FORMATAR dados
  // ✅ Use métodos estáticos (static) em Presenters
  // ✅ Crie métodos diferentes para formatos diferentes
  // ✅ Presenters NÃO acessam banco de dados
  // ✅ Presenters NÃO contêm lógica de negócio
  //
  // ❌ NÃO faça consultas SQL em Presenters
  // ❌ NÃO coloque validações em Presenters
  // ❌ NÃO misture formatação com lógica de negócio
  //
  // EXEMPLOS DE USO:
  // - toApi(): Resposta padrão da API
  // - toCsv(): Exportação CSV
  // - toXml(): Integração com sistemas legados
  // - toPdf(): Dados para geração de PDF
  // - toOpenData(): API pública com menos dados
  // - toAdmin(): API admin com mais dados
  // ============================================================
}
