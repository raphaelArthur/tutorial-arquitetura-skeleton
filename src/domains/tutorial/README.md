# 📚 MÓDULO TUTORIAL - GUIA COMPLETO PARA ESTAGIÁRIOS

## 🎯 Objetivo

Este módulo serve como um **tutorial completo** de como implementar funcionalidades seguindo a arquitetura hexagonal/DDD do projeto. Use-o como referência para criar novos módulos!

---

## 🗺️ Mapa do Módulo (Ordem de Leitura)

Siga esta ordem para entender como tudo funciona:

### **1. PASSO 1: Entity** 📦
**Arquivo:** `src/infrastructure/database/entities/tutorial-curso.entity.ts`

**O que é:** Mapeia uma tabela do banco de dados  
**O que você vai aprender:**
- Decorators do TypeORM (@Entity, @Column, @PrimaryColumn)
- Como mapear colunas do banco
- Diferença entre snake_case (banco) e camelCase (TypeScript)
- O que NÃO fazer em uma Entity read-only

---

### **2. PASSO 2: DTO de Filtro** 🔍
**Arquivo:** `src/domains/tutorial/dtos/filter-curso.dto.ts`

**O que é:** Define quais filtros o usuário pode passar  
**O que você vai aprender:**
- Decorators de validação (class-validator)
- Como documentar no Swagger (@ApiPropertyOptional)
- Paginação (page, limit)
- Ordenação (orderBy, order)
- Conversão de tipos (@Type, @Transform)

---

### **3. PASSO 3: DTO de Resposta** 📤
**Arquivo:** `src/domains/tutorial/dtos/curso-response.dto.ts`

**O que é:** Define como os dados são retornados para o usuário  
**O que você vai aprender:**
- Diferença entre Entity e Response DTO
- Estrutura de resposta paginada
- Documentação no Swagger
- Por que separar input (Filter) de output (Response)

---

### **4. PASSO 4: Interface do Repository** 📋
**Arquivo:** `src/infrastructure/repositories/interfaces/i-tutorial-curso-query.repository.ts`

**O que é:** Contrato (interface) das operações de banco  
**O que você vai aprender:**
- O que é um "Port" na Arquitetura Hexagonal
- Como definir interfaces
- Por que usar interfaces ao invés de classes
- Princípio da Inversão de Dependência (SOLID)

---

### **5. PASSO 5: Implementação do Repository** 🔧
**Arquivo:** `src/infrastructure/repositories/tutorial-curso-query.repository.ts`

**O que é:** Implementação REAL das operações de banco  
**O que você vai aprender:**
- TypeORM QueryBuilder
- Como aplicar filtros dinamicamente
- Paginação com skip/take
- Busca parcial com ILIKE
- Conversão Entity → DTO
- Injeção de dependência (@Injectable, @InjectRepository)

---

### **6. PASSO 6: Query Service (Use Case)** 💼
**Arquivos:**
- `src/domains/tutorial/queries/find-cursos.query.ts`
- `src/domains/tutorial/queries/get-curso-by-id.query.ts`

**O que é:** Casos de uso (lógica de negócio)  
**O que você vai aprender:**
- O que são Use Cases
- Onde fica a lógica de negócio
- Princípio da Responsabilidade Única (SOLID)
- Como injetar repositórios
- Validações de negócio
- Diferença entre FindAll e FindById

---

### **7. PASSO 7: Presenter** 🎨
**Arquivo:** `src/presentation/presenters/curso.presenter.ts`

**O que é:** Formata dados para diferentes saídas  
**O que você vai aprender:**
- Como formatar para JSON, CSV, XML
- Diferentes formatos para diferentes contextos
- Métodos estáticos
- Quando usar Presenters vs DTOs

---

### **8. PASSO 8: Controller** 🚪
**Arquivo:** `src/gateways/controllers/tutorial-curso.controller.ts`

**O que é:** Porta de entrada HTTP da aplicação  
**O que você vai aprender:**
- Decorators do NestJS (@Controller, @Get, @Post)
- Como receber parâmetros (@Query, @Param, @Body)
- Documentação Swagger completa
- Controllers magros (thin) - sem lógica
- Como delegar para Use Cases

---

### **9. PASSO 9: Module** ⚙️
**Arquivo:** `src/domains/tutorial/tutorial.module.ts`

**O que é:** Configuração e registro de componentes  
**O que você vai aprender:**
- Sistema de módulos do NestJS
- Como registrar Controllers, Providers, Repositories
- Injeção de dependência com tokens
- O que exportar para outros módulos
- Como organizar imports/exports

---

### **10. PASSO 10: Testes** ✅
**Arquivo:** `src/domains/tutorial/queries/find-cursos.query.spec.ts`

**O que é:** Testes automatizados  
**O que você vai aprender:**
- Estrutura de testes (Arrange-Act-Assert)
- Como criar mocks
- Testes unitários vs integração vs E2E
- Framework Jest
- Boas práticas de testes

---

## 🚀 Como Usar Este Tutorial

### **Para Criar um Novo Módulo:**

1. **Copie a estrutura:**
   ```
   cp -r src/domains/tutorial src/domains/seu-modulo
   ```

2. **Renomeie os arquivos:**
   - `tutorial-curso.entity.ts` → `seu-modulo.entity.ts`
   - `FilterCursoDto` → `FilterSeuModuloDto`
   - etc.

3. **Adapte para seu domínio:**
   - Mude os campos da Entity
   - Ajuste os filtros no FilterDto
   - Adapte a lógica de negócio nos Query Services

4. **Registre no AppModule:**
   ```typescript
   @Module({
     imports: [
       // ... outros
       SeuModuloModule,
     ],
   })
   export class AppModule {}
   ```

5. **Teste no Swagger:**
   - Acesse: http://localhost:3000/api/v1/api-docs
   - Teste os endpoints criados

---

## 🎓 Conceitos Importantes

### **Arquitetura Hexagonal**
```
HTTP Request → Controller → Use Case → Repository → Database
                 ↓             ↓           ↓
              Gateway      Domain    Infrastructure
```

### **Fluxo de Dados (Read-only)**
```
1. Usuário faz requisição: GET /api/v1/tutorial/cursos?nome=Javascript
2. Controller recebe e valida (FilterCursoDto)
3. Controller chama Use Case (FindCursosQuery)
4. Use Case aplica regras de negócio
5. Use Case chama Repository
6. Repository monta query SQL
7. Repository executa no banco
8. Repository converte Entity → DTO
9. Use Case retorna para Controller
10. Controller retorna HTTP 200 + JSON
```

### **SOLID Principles**
- **S**ingle Responsibility: Cada classe tem UMA responsabilidade
- **O**pen/Closed: Aberto para extensão, fechado para modificação
- **L**iskov Substitution: Interfaces substituíveis
- **I**nterface Segregation: Interfaces pequenas e específicas
- **D**ependency Inversion: Dependa de abstrações, não implementações

---

## 📝 Checklist para Novo Módulo

- [ ] Entity criada e mapeada
- [ ] FilterDto com validações
- [ ] ResponseDto documentado
- [ ] Interface do Repository
- [ ] Implementação do Repository
- [ ] Query Services (Use Cases)
- [ ] Presenter (se necessário)
- [ ] Controller com Swagger
- [ ] Module configurado
- [ ] Testes unitários
- [ ] Testado no Swagger
- [ ] Documentação atualizada

---

## 🆘 Problemas Comuns

### **Erro: Entity não encontrada**
**Solução:** Registre no `TypeOrmModule.forFeature([SuaEntity])`

### **Erro: Repository não injetado**
**Solução:** Adicione o provider no `@Module({ providers: [...] })`

### **Erro: Rota não encontrada (404)**
**Solução:** Verifique se o módulo está importado no `AppModule`

### **Erro: Validação falhou**
**Solução:** Verifique os decorators no FilterDto (@IsString, @IsOptional, etc)

### **Erro: Teste falhando**
**Solução:** Verifique se criou os mocks corretamente no `beforeEach()`

---

## 🎯 Próximos Passos

Depois de entender este tutorial, você pode:

1. **Criar seu primeiro módulo real** (Ex: Usuários, Produtos, Pedidos)
2. **Adicionar mais Query Services** (Ex: ExportarCSV, Dashboard)
3. **Implementar Cache** (Redis)
4. **Criar Report Worker** (Relatórios assíncronos)
5. **Adicionar Testes E2E**

---

## 📚 Recursos Adicionais

- [Documentação NestJS](https://docs.nestjs.com/)
- [TypeORM Documentation](https://typeorm.io/)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)

---

**Dúvidas?** Consulte os comentários detalhados em cada arquivo! 💡

**Boa sorte!** 🚀




