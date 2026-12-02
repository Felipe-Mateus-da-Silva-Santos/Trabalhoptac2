# Biblioteca Online

Aplicação web de biblioteca feita com Vite, React 18, Tailwind CSS v4 e shadcn/ui.
Permite filtrar livros por gênero, emprestar e devolver, reservar por e-mail,
consultar disponibilidade, alternar entre tema claro e escuro e acompanhar
as últimas ações em um painel de atividade.

**Autor:** Felipe Mateus da Silva Santos · **Turma:** INFO 4A · **Disciplina:** PTAC2

## Tecnologias

- Vite + React 18
- Tailwind CSS v4 (plugin `@tailwindcss/vite`)
- shadcn/ui (`Button`, `Input`, `Card`)

## Como rodar

```bash
git clone [URL do repositório]
cd biblioteca
npm install
npm run dev
```

A aplicação abre em `http://localhost:5173`.

## Estrutura

```
src/
├── components/   Header, FilterBar, BookGrid, BookCard, LoanPanel,
│                 ReservationForm, ActivityPanel, Footer e ui/ (shadcn)
├── data/
│   └── books.js  catálogo (10 livros, 5 gêneros)
├── lib/
│   ├── eventBus.js          Observer (subscribe / emit)
│   ├── checkAvailability.js simulação de requisição com Promise + setTimeout
│   └── ordemDeExecucao.js   demonstração do event loop
└── App.jsx       estado do gênero, dos empréstimos e do tema
```

## Requisitos implementados

| RF | Resumo |
|----|--------|
| RF1 | Componentes em arquivos separados e catálogo em `src/data/books.js` |
| RF2 | Layout mobile-first (1, 2 e 3 colunas), estados `hover:` e `focus:` |
| RF3 | Filtro por gênero com estado elevado para o `App` e `aria-pressed` |
| RF4 | Empréstimo e devolução, sem duplicar, contador `Empréstimos (n)` derivado do estado |
| RF5 | Formulário de reserva com input controlado e validação de e-mail |
| RF6 | Tema claro/escuro com classe `dark` e componentes shadcn/ui |
| RF7 | Consulta de disponibilidade com `Promise` e `setTimeout` |
| RF8 | Painel de atividade com event bus (Observer) e `useEffect` com cleanup |

## RF7: ordem de execução no console

**Pergunta:** o que aparece primeiro no console: `console.log('sincrono')`,
`console.log('microtask')` (dentro de um `Promise.then`) ou
`console.log('macrotask')` (dentro de um `setTimeout`)? Por quê?

**Resposta:** a ordem é `sincrono`, `microtask` e `macrotask`.

O código síncrono é executado direto na **call stack**, por isso o
`console.log('sincrono')` roda primeiro. O `Promise.then` não executa na hora:
seu callback é colocado na fila de **microtasks**. O `setTimeout`, mesmo com
atraso de 0 ms, tem o callback enviado à fila de **macrotasks** (callback queue).

Quando a call stack esvazia, o event loop primeiro executa todas as microtasks
pendentes, e só depois pega a próxima macrotask. Por isso `microtask` aparece
antes de `macrotask`, apesar de o `setTimeout` ter sido registrado antes do
`then` no código.

A demonstração está em `src/lib/ordemDeExecucao.js` e a simulação de consulta
usada na interface está em `src/lib/checkAvailability.js`.


| Tela | Captura |
| :--- | :--- |
| Catálogo no desktop | ![Desktop](./biblioteca/capturas/desktop.png) |
| Catálogo no celular | ![Celular](./biblioteca/capturas/celular.png) |
| Tema escuro | ![Escuro](./biblioteca/capturas/tema-escuro.png) |
| Empréstimos e contador | ![Empréstimos](./biblioteca/capturas/emprestimos.png) |
| Formulário com erro | ![Erro](./biblioteca/capturas/formulario-erro.png) |
| Formulário com sucesso | ![Sucesso](./biblioteca/capturas/formulario-sucesso.png) |
| Painel de atividade | ![Atividade](./biblioteca/capturas/atividade.png) |

| Empréstimos e contador | ![Empréstimos](Trabalho_ptac2/biblioteca/capturas/emprestimos.png) |
| Formulário com erro | ![Erro](Trabalho_ptac2/biblioteca/capturas/formulario-erro.png) |
| Formulário com sucesso | ![Sucesso](Trabalho_ptac2/biblioteca/capturas/formulario-sucesso.png) |
| Painel de atividade | ![Atividade](Trabalho_ptac2/biblioteca/capturas/atividade.png) |
