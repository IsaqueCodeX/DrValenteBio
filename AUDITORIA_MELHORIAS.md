# Auditoria de Prontidão para Produção (Deep Dive)

**Data:** 14/02/2026
**Responsável:** Antigravity (Senior Tech Lead)
**Status do Projeto:** Migração de MVP para Produção

---

## 1. Sanitização (Segurança & Limpeza)

- [ ] **[CRÍTICO] package.json:** Presença de dependência `lovable-tagger`. **Ação:** Remover.
- [ ] **[CRÍTICO] vite.config.ts:** Plugin `componentTagger` do Lovable ativo. **Ação:** Remover import e plugin.
- [ ] **[CRÍTICO] index.html:** Metadados (Title, Author, OG Tags) referenciam "Lovable". **Ação:** Substituir por informações do cliente ("Valente Advocacia").
- [ ] **[MÉDIO] Código Fonte:** Verificar se há comentários residuais de IA em arquivos CSS ou componentes UI (varredura manual recomendada em `src/components/ui`).

## 2. Auditoria Técnica (Quality & Performance)

- [ ] **[PERFORMANCE] Index.tsx:** O efeito de Parallax usa `useState` atrelado ao evento `scroll`. Isso causa re-renders excessivos (60fps) na thread principal.
  > *Correção:* Mudar para CSS puro (`transform: translateZ`) ou usar `requestAnimationFrame`/Motion library.
- [ ] **[SMELL] Index.tsx:** Definição de componente `ScrollReveal` e dados `practiceAreas` dentro do arquivo da página.
  > *Correção:* Extrair para `src/components/ScrollReveal.tsx` e `src/data/practiceAreas.ts`.
- [ ] **[DRY / Tailwind] Index.tsx:** Classes utilitárias repetidas excessivamente nos botões de contato e cards de área.
  > *Correção:* Criar componentes desacoplados `<ContactButton />` e `<ServiceCard />`.
- [ ] **[SMELL] App.tsx:** Importação duplicada de Toasters (`sonner` e `toaster`). Verificar se ambos são necessários. Se apenas um for usado, remover o outro.

## 3. UX & SEO (User Centric)

- [ ] **[SEO] index.html:** Atributo `lang="en"`. **Ação:** Mudar para `pt-BR`.
- [ ] **[SEO] Headings:** Hierarquia de títulos parece correta (`h1` Dr. Valente, `h2` Áreas), mas verificar se há `h3` para os cards de serviço para melhor navegação por leitor de tela.
- [ ] **[UX] Layout:** O container principal usa `max-w-md`, limitando a largura da aplicação (estilo "Bio/Linktree"). Confirmar se é intencional. (Se for, está correto para o propósito).
- [ ] **[Acessibilidade]:** Botões com apenas ícone ou links sociais precisam de `aria-label` explícito se o texto não for descritivo o suficiente para leitores de tela.

---

## Próximos Passos (Plano de Execução)

1. **Sanitização Imediata:** Limpar metadados e dependências de IA.
2. **Refatoração do Index.tsx:** Componentização e limpeza de código.
3. **Otimização de Performance:** Resolver o re-render do scroll.
