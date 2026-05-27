# Ginte Agro

Landing page do **Ginte Agro** — sistema de gestao para produtores rurais, cooperativas e agroindustrias.

## Diferenciais visuais

- **Hero editorial centrado** — sem card lateral, texto grande (lg:text-8xl) com trust badges (CPF/CNPJ, Livro Caixa Digital, NFe integrada, Cooperativas)
- **Secao exclusiva: Livro Caixa Digital** — mock de escrituracao com tabela de entradas/saidas (safra, insumos, manutencao)
- **Secao exclusiva: Multi-Produtor** — mock de painel cooperativa com 3 produtores rurais e inscricoes estaduais independentes
- **Sem PDV e Delivery** — secoes removidas (agro nao tem caixa nem entrega)
- **Sem Integracoes** — secao removida (integradores sao internos ao sistema)

## Modulos do produto

- Documentos fiscais (NFe, NFCe, NFSe)
- Controle fiscal e tributario (Livro Caixa Digital)
- Painel do Contador
- Cadastro de imovel rural
- Controle financeiro
- Controle de estoque e producao

## Stack

Next.js 15 (App Router) | TypeScript | Tailwind CSS v4 | shadcn/ui

## Estrutura

```
src/
  app/ginte-agro/        # Rota da LP
  features/ginte-agro/   # Componentes e conteudo
    components/           # 17+ componentes (hero, mocks, secoes)
    content/              # Dados (modulos, features, FAQ, SEO, JSON-LD)
  config/ginte-agro.ts   # WhatsApp, telefone, email
```

---

Desenvolvido por [@manfredeveloper](https://github.com/manfredeveloper)
