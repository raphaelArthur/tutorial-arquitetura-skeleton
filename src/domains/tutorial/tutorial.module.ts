/**
 * ====================================================================
 * 📚 TUTORIAL - PASSO 9: MODULE (Configuração do NestJS)
 * ====================================================================
 *
 * O QUE É: Um módulo agrupa componentes relacionados (Controllers,
 * Services, Repositories) e define suas dependências.
 *
 * QUANDO USAR: Para cada domínio ou feature da aplicação.
 *
 * IMPORTANTE: Módulos são fundamentais no NestJS!
 * Eles organizam o código e permitem:
 * 1. Injeção de Dependência
 * 2. Lazy Loading (carregar sob demanda)
 * 3. Encapsulamento
 * 4. Reutilização
 *
 * DECORATORS:
 * - @Module(): Define um módulo
 *   - imports: Módulos que este módulo precisa
 *   - controllers: Controllers deste módulo
 *   - providers: Services, Repositories, etc
 *   - exports: O que este módulo disponibiliza para outros
 *
 * ====================================================================
 */

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Entity
import { TutorialCursoEntity } from '@infrastructure/database/entities/tutorial-curso.entity';

// Repository
import { TutorialCursoQueryRepository } from '@infrastructure/repositories/tutorial-curso-query.repository';

// Query Services (Use Cases)
import { FindCursosQuery } from './queries/find-cursos.query';
import { GetCursoByIdQuery } from './queries/get-curso-by-id.query';

// Controller
import { TutorialCursoController } from '@gateways/controllers/tutorial-curso.controller';

/**
 * Módulo Tutorial de Cursos.
 *
 * ORGANIZAÇÃO:
 * Este módulo contém TUDO relacionado ao domínio "Tutorial Cursos":
 * - Entity (mapeamento do banco)
 * - Repository (acesso aos dados)
 * - Query Services (casos de uso)
 * - Controller (endpoints HTTP)
 */
@Module({
  // ============================================================
  // IMPORTS: Módulos que ESTE módulo precisa
  // ============================================================
  imports: [
    /**
     * TypeOrmModule.forFeature([...])
     *
     * IMPORTANTE: Registra as Entities que este módulo vai usar.
     * Isso permite injetar Repository<TutorialCursoEntity> no código.
     */
    TypeOrmModule.forFeature([TutorialCursoEntity]),
  ],

  // ============================================================
  // CONTROLLERS: Endpoints HTTP deste módulo
  // ============================================================
  controllers: [
    TutorialCursoController, // ← GET /api/v1/tutorial/cursos
  ],

  // ============================================================
  // PROVIDERS: Services, Repositories, Guards, etc
  // ============================================================
  providers: [
    /**
     * Repository: Implementação do acesso aos dados
     *
     * IMPORTANTE: Usamos um "token" para injetar a interface.
     * Isso permite trocar a implementação facilmente (Inversão de Dependência).
     */
    {
      provide: 'ITutorialCursoQueryRepository', // ← Token (nome)
      useClass: TutorialCursoQueryRepository, // ← Implementação
    },

    /**
     * Query Services: Casos de uso
     *
     * IMPORTANTE: Estes são os Use Cases que contêm a lógica de negócio.
     */
    FindCursosQuery, // ← Use Case: Buscar cursos com filtros
    GetCursoByIdQuery, // ← Use Case: Buscar curso por ID
  ],

  // ============================================================
  // EXPORTS: O que este módulo disponibiliza para OUTROS módulos
  // ============================================================
  exports: [
    /**
     * Exportar Query Services permite que outros módulos os usem.
     *
     * EXEMPLO: Se você tiver um módulo de Relatórios que precisa
     * listar cursos, ele pode importar TutorialModule e usar FindCursosQuery.
     */
    FindCursosQuery,
    GetCursoByIdQuery,
  ],
})
export class TutorialModule {}

// ============================================================
// 💡 COMO REGISTRAR ESTE MÓDULO NO APP:
// ============================================================
// No arquivo src/app.module.ts, adicione:
//
// @Module({
//   imports: [
//     // ... outros módulos
//     TutorialModule, // ← Adicione aqui
//   ],
// })
// export class AppModule {}
// ============================================================

// ============================================================
// 💡 DICAS IMPORTANTES:
// ============================================================
// ✅ Crie um módulo para cada domínio/feature
// ✅ Use forFeature([]) para registrar Entities
// ✅ Use tokens (strings) para injetar interfaces
// ✅ Exporte apenas o que outros módulos precisam
// ✅ Mantenha módulos coesos (relacionados)
//
// ❌ NÃO crie módulos gigantes (use submódulos)
// ❌ NÃO exponha implementações (exporte interfaces)
// ❌ NÃO crie dependências circulares entre módulos
// ❌ NÃO coloque tudo no AppModule
//
// ESTRUTURA RECOMENDADA:
// - 1 Módulo por Domínio (UserModule, ProductModule)
// - 1 Módulo por Feature (AuthModule, NotificationModule)
// - 1 Módulo compartilhado (SharedModule)
// ============================================================
