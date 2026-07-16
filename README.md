# Microfrontends

Proof of concept de arquitetura de microfrontends usando [Module Federation](https://module-federation.io/) com Vite. Um `portal` (host) carrega em runtime dois microsites (`app1` e `app2`) como remotes.

## Estrutura do projeto

```
app1/     -> microsite remoto (expõe ./App), roda na porta 5001
app2/     -> microsite remoto (expõe ./App), roda na porta 5002
portal/   -> host, consome app1 e app2 em runtime, roda na porta 5000
```

Cada pasta é um projeto Vite + React independente, com seu próprio `package.json`/`node_modules`.

## Como funciona

- **app1** e **app2** usam o plugin `@module-federation/vite` (`federation` + `createModuleFederationConfig`) para expor o componente `./App` (`src/App.jsx`) como `remoteEntry.js`.
- **portal** não usa o plugin de build do Module Federation. Ele é um host "pure runtime": usa `init` e `loadRemote` do `@module-federation/enhanced/runtime` para registrar os remotes e carregar os componentes expostos dinamicamente com `React.lazy` + `Suspense`.
- A lista de remotes que o portal consome **não é fixa no código**: é carregada via `fetch` de [`portal/public/microfrontends.json`](portal/public/microfrontends.json) (simulando uma consulta a um banco/API), contendo `name`, `label`, `entry` (URL do `remoteEntry.js`) e `expose` de cada microsite.
- `react`, `react-dom`, `react/jsx-runtime` e `react/jsx-dev-runtime` são configurados como dependências compartilhadas (`singleton: true`) no `init()` do portal, para evitar múltiplas cópias do React entre host e remotes (o que causaria erro de "Invalid hook call").

## Rodando o projeto

Instale as dependências e suba cada app em um terminal separado (nessa ordem, remotes primeiro):

```bash
# terminal 1
cd app1 && npm install && npm run dev   # http://localhost:5001

# terminal 2
cd app2 && npm install && npm run dev   # http://localhost:5002

# terminal 3
cd portal && npm install && npm run dev # http://localhost:5000
```

Acesse [http://localhost:5000](http://localhost:5000) — o portal buscará `microfrontends.json`, registrará os remotes via `init()` e renderizará `app1` e `app2` dinamicamente.

## Adicionando um novo microsite

1. Crie um novo projeto Vite + React seguindo o padrão de `app1`/`app2`, expondo `./App` via `@module-federation/vite` em uma porta própria.
2. Adicione uma nova entrada em [`portal/public/microfrontends.json`](portal/public/microfrontends.json) com `name`, `label`, `entry` e `expose`.
3. Não é necessário alterar código do portal — a lista é lida dinamicamente em runtime.
