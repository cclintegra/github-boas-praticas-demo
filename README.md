# GitHub e boas práticas · repositório de demonstração

Repositório de exemplo da talk **GitHub e boas práticas**. O código é um mini-módulo de descontos, só para ter o que versionar; o que importa aqui é o **fluxo**: branches, commits, pull requests, revisão, tags e versões.

> Projeto fictício. As chaves `CCLI-1xx` são exemplos de tasks do Jira.

## O fluxo em uma tela

```
feat/CCLI-123-…  ──PR + squash──▶  main  ──corte──▶  release/x.y.z  ──tag──▶  x.y.z-rc.N  ──aceite──▶  x.y.z
(trabalho, curta)                (única permanente)   (congelada)              (HMG)                    (PRD)
```

- **Só a `main` é permanente.** Tudo entra nela por PR revisado e com CI verde.
- **Produção é uma tag** (`1.1.0`), criada no mesmo commit da última candidata aprovada (`1.1.0-rc.2`).
- **Toda correção volta para a `main`** (`git cherry-pick -x`).

Veja no histórico deste repositório o ciclo completo da versão `1.1.0`: corte, correção na release, aceite e volta da correção para a `main`.

```bash
git log --oneline --graph --all --decorate
```

## Nome da branch

```
<tipo>/<CHAVE-DO-JIRA>-<descricao-curta>

feat/CCLI-262-lixeira-de-documentos
fix/CCLI-301-calculo-de-desconto
chore/atualiza-dependencias
release/1.4.0
hotfix/1.4.1
```

| Tipo | Uso | Chave do Jira | Impacto na versão |
|---|---|---|---|
| `feat/` | Funcionalidade nova | Obrigatória | MINOR |
| `fix/` | Correção | Obrigatória | PATCH |
| `refactor/` | Mudança interna sem alterar comportamento | Obrigatória | PATCH |
| `perf/` | Desempenho | Obrigatória | PATCH |
| `test/` | Só testes | Obrigatória | — |
| `build/` `docs/` `chore/` `ci/` | Build, documentação, manutenção, pipeline | Opcional | — |
| `release/x.y.z` `hotfix/x.y.z` | Branches de versão | — | Define a versão |

Regras: minúsculas e kebab-case (`a-z`, `0-9`, `-`); a chave mantém o formato do Jira (`CCLI-262`); descrição curta que diz o resultado; uma branch por task.

O CI valida o nome com [`scripts/check-branch-name.sh`](scripts/check-branch-name.sh). Para validar antes do push:

```bash
git config core.hooksPath .githooks
```

## Título do PR e commits (Conventional Commits)

```
<tipo>(<escopo>)!: <descrição no imperativo, minúscula, sem ponto final>

Refs: CCLI-262
```

- O merge é **só por squash**: o título do PR vira o commit na `main`. Por isso o CI valida o **título do PR** ([`commitlint.config.mjs`](commitlint.config.mjs)); os commits de dentro da branch podem ser livres.
- Escopos permitidos neste repositório: `financeiro`, `relatorios`, `auth`, `infra`, `deps`.
- `feat` → MINOR · `fix`/`perf`/`refactor` → PATCH · `!` ou `BREAKING CHANGE:` → MAJOR.

## Regras do repositório

| Alvo | Push direto | Force-push | PR | Aprovações | CI verde |
|---|---|---|---|---|---|
| `main` | Não | Não | Obrigatório | 1, de quem não é o autor | Sim |
| `release/*`, `hotfix/*` | Não | Não | Obrigatório | 1 | Sim |
| Tags | Só criação | Não, e não se apaga | — | — | — |

Merge só por squash, conversas resolvidas antes do merge e branch apagada automaticamente após o merge.

## Roteiro da demonstração

1. **Branch certa e PR verde**
   ```bash
   git switch main && git pull
   git switch -c feat/CCLI-999-exemplo-da-talk
   # edite algo em src/, rode os testes
   npm test
   git commit -am "wip"
   git push -u origin feat/CCLI-999-exemplo-da-talk
   gh pr create --title "feat(financeiro): exemplo da talk" --body "Refs: CCLI-999"
   ```
   Mostre o template do PR, os três checks do CI e o botão **Squash and merge** bloqueado até a aprovação.
2. **Branch errada e PR vermelho:** repita com `feature/exemplo` e título `ajustes`. Os checks *Nome da branch* e *Título do PR* falham.
3. **Push direto na main é recusado:** `git push origin main` com um commit local é rejeitado pelas regras do repositório.
4. **Tags:** `git tag` lista `1.0.0`, `1.1.0-rc.1`, `1.1.0-rc.2` e `1.1.0`; `1.1.0-rc.2` e `1.1.0` apontam para o mesmo commit.

Feche os PRs de teste e apague as branches ao final.

## Estrutura

```
src/                     código de exemplo (descontos e relatório CSV)
test/                    testes (node --test)
scripts/                 validação do nome da branch
.githooks/pre-push       mesmo script, antes do push (opcional)
.github/workflows/ci.yml CI: nome da branch, título do PR e testes
.github/pull_request_template.md
commitlint.config.mjs    regras do título do PR
cliff.toml               changelog e próxima versão (git-cliff)
```
