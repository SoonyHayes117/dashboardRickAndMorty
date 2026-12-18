# Rick and Morty Dashboard

Aplicação frontend em React para consultar **personagens** e **episódios** da série Rick and Morty, com dados obtidos em tempo real da [Rick and Morty API](https://rickandmortyapi.com/).

## Identificação do aluno

| Campo | Valor |
| --- | --- |
| Nome completo | `[Davi Henrique Floriano Maia]` |
| Matrícula | `[24009979]` |
| Usuário do GitHub | `[SoonyHayes117]` |
| Repositório | `https://github.com/[SoonyHayes117]/dashboardRickAndMorty` |

## Descrição e objetivo

O dashboard tem duas telas, com a mesma identidade visual e navegação pelo menu superior:

- **Personagens** (`/personagens`): cards com imagem, nome, status (vivo, morto ou desconhecido), espécie, gênero, origem e localização atual. Inclui busca por nome, filtros de status, espécie e gênero, e paginação.
- **Episódios** (`/episodios`): cards com nome, código (ex.: `S01E01`), data de exibição, temporada e número do episódio (os dois últimos extraídos do código). Inclui busca por nome, busca por código e filtro por temporada, além de paginação.

Comportamentos das duas telas:

- A paginação usa os dados que a própria API devolve (`info.pages`, `info.next`, `info.prev`), com 20 itens por página.
- Os filtros e a página ficam na URL (ex.: `/personagens?status=dead&page=2`). Assim, recarregar a página ou usar o botão "voltar" do navegador mantém a consulta.
- Enquanto a API responde, a tela mostra um *skeleton* (cards cinzas animados). Uma busca sem resultados mostra uma mensagem com o botão "Limpar filtros". Uma falha de comunicação (sem internet, tempo esgotado, erro HTTP ou limite de requisições) mostra uma mensagem de erro com o botão "Tentar novamente".
- O layout se adapta a computador, tablet e celular.

Nenhum dado é fixo ou simulado: todas as informações exibidas vêm da API no momento da consulta.

## Tecnologias e versões

| Item | Versão |
| --- | --- |
| JavaScript (ES Modules) + JSX | — |
| [React](https://react.dev/) | 19.3.1 |
| [React DOM](https://react.dev/) | 19.3.1 |
| [React Router](https://reactrouter.com/) (`react-router-dom`) | 7.18.7 |
| [Lucide React](https://lucide.dev/) (ícones) | 1.93.0 |
| [Vite](https://vite.dev/) (servidor de desenvolvimento e build) | 8.4.4 |
| `@vitejs/plugin-react` | 6.3.1 |
| CSS puro (sem framework de estilos) | — |
| Fetch API nativa do navegador (requisições HTTP) | — |

As versões estão fixadas no `package.json`, e o `package-lock.json` registra a árvore completa de dependências. Por isso a instalação reproduz exatamente o ambiente testado.

## Requisitos de ambiente

| Ferramenta | Versão | Observação |
| --- | --- | --- |
| Sistema operacional | Windows 10/11, macOS ou Linux | Testado no Windows 11 |
| [Node.js](https://nodejs.org/) | **20.19 ou superior** (ou 22.12+) | Exigência do Vite 8. Testado com Node.js 24.21.0 |
| npm | 10 ou superior (já vem com o Node.js) | Testado com npm 11.19.0 |
| [Git](https://git-scm.com/) | qualquer versão recente | Para clonar o repositório |
| Navegador | Chrome, Edge, Firefox ou Safari atualizados | — |
| **Conexão com a internet** | **obrigatória** | Veja a seção abaixo |

Para conferir as versões instaladas, rode no terminal:

```bash
node -v
npm -v
git --version
```

Se o Node.js não estiver instalado ou tiver versão inferior a 20.19, baixe a versão **LTS** em <https://nodejs.org/>. O npm é instalado junto.

## Conexão com a internet

A aplicação **precisa de internet** em dois momentos:

1. **Na instalação**, para baixar as dependências do registro do npm.
2. **Durante o uso**, pois todas as telas consultam a Rick and Morty API (`https://rickandmortyapi.com/api`) em tempo real. Sem conexão, a interface mostra uma mensagem de erro com o botão "Tentar novamente".

Não é necessária nenhuma chave de API, conta ou arquivo `.env`.

## Passo a passo de instalação e execução

Os comandos abaixo funcionam no **Prompt de Comando, PowerShell ou Git Bash (Windows)** e no **Terminal (macOS/Linux)**.

### 1. Obter o código

```bash
git clone https://github.com/[USUARIO]/dashboardRickAndMorty.git
cd dashboardRickAndMorty
```

> Sem o Git, também é possível baixar o ZIP pelo botão **Code → Download ZIP** no GitHub, extrair e abrir o terminal dentro da pasta extraída `dashboardRickAndMorty-main`.

### 2. Instalar as dependências

```bash
npm install
```

O comando lê o `package.json` e o `package-lock.json` e cria a pasta `node_modules`. Leva cerca de 1 minuto, dependendo da conexão.

### 3. Iniciar a aplicação

```bash
npm run dev
```

O terminal mostrará algo como:

```
VITE v8.4.4  ready in 500 ms
➜  Local:   http://localhost:5173/
```

### 4. Abrir no navegador

Acesse **<http://localhost:5173/>**. A aplicação abre na tela de **Personagens**, e a tela de **Episódios** fica no menu superior.

- **Endereço:** `localhost`
- **Porta:** `5173`

> Se a porta 5173 já estiver em uso por outro programa, o Vite escolhe automaticamente a próxima livre (5174, 5175…). Use o endereço exibido na linha `Local:` do terminal.

### 5. Encerrar

No terminal em que o servidor está rodando, pressione `Ctrl + C`.

### (Opcional) Gerar e testar a versão de produção

```bash
npm run build
npm run preview
```

O `build` gera os arquivos otimizados na pasta `dist/`, e o `preview` os serve em **<http://localhost:4173/>**.

## Scripts disponíveis

| Comando | O que faz |
| --- | --- |
| `npm install` | Instala as dependências |
| `npm run dev` | Inicia o servidor de desenvolvimento em `http://localhost:5173` |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Serve a versão de produção em `http://localhost:4173` |

## API utilizada

**Rick and Morty API**: API REST pública e gratuita, que dispensa autenticação.

- Site e documentação: <https://rickandmortyapi.com/> e <https://rickandmortyapi.com/documentation>
- Endpoint de personagens: <https://rickandmortyapi.com/api/character>
  - Parâmetros usados: `page`, `name`, `status`, `species`, `gender`
- Endpoint de episódios: <https://rickandmortyapi.com/api/episode>
  - Parâmetros usados: `page`, `name`, `episode`

Detalhes do comportamento da API tratados no código:

- As respostas de lista têm o formato `{ info: { count, pages, next, prev }, results: [...] }`.
- Uma busca sem correspondência, ou uma página inexistente, retorna **HTTP 404** com `{"error":"There is nothing here"}`. O app trata esse caso como "nenhum resultado", não como falha.
- O filtro `episode` aceita parte do código: `S02` retorna todos os episódios da 2ª temporada. É assim que funciona o filtro por temporada.

## Estrutura do projeto

```
dashboardRickAndMorty/
├── README.md               # Esta documentação
├── LICENSE                 # Licença MIT
├── .gitignore              # Arquivos que não vão para o Git (node_modules, dist, logs…)
├── package.json            # Dependências e scripts
├── package-lock.json       # Versões exatas de todas as dependências
├── vite.config.js          # Configuração do Vite (plugin React, portas)
├── index.html              # HTML base onde o React é montado
├── public/
│   └── portal.svg          # Ícone da aba do navegador
└── src/
    ├── main.jsx            # Ponto de entrada: monta o React com o roteador
    ├── App.jsx             # Definição das rotas
    ├── assets/
    │   └── portal.svg      # Logotipo do cabeçalho
    ├── config/
    │   ├── api.js          # URL base, endpoints, timeout e tempo de debounce
    │   └── filters.js      # Opções dos filtros (valores aceitos pela API + rótulos)
    ├── services/
    │   ├── httpClient.js   # fetch com timeout, cancelamento e tratamento de erros HTTP
    │   ├── characterService.js
    │   └── episodeService.js
    ├── hooks/
    │   ├── useApiResource.js  # Estado da requisição (loading/success/error) + retry
    │   ├── useUrlFilters.js   # Filtros e página sincronizados com a URL
    │   └── useDebounce.js     # Atraso na busca enquanto o usuário digita
    ├── utils/
    │   ├── episode.js      # Extrai temporada e número de "S01E11"
    │   ├── format.js       # Traduções, datas em pt-BR, textos padrão
    │   └── pagination.js   # Calcula os botões da paginação (com reticências)
    ├── components/         # Componentes reutilizáveis (cada um com seu .css)
    │   ├── Layout.jsx          # Cabeçalho, navegação e rodapé
    │   ├── PageHeader.jsx      # Título da tela + contador de resultados
    │   ├── FilterBar.jsx       # Contêiner dos filtros + "Limpar filtros"
    │   ├── SearchInput.jsx     # Campo de busca com debounce
    │   ├── SelectFilter.jsx    # Lista suspensa de filtro
    │   ├── ResourceView.jsx    # Decide: skeleton, erro, vazio ou grade + paginação
    │   ├── CharacterCard.jsx
    │   ├── EpisodeCard.jsx
    │   ├── StatusBadge.jsx     # Indicador colorido de status
    │   ├── Pagination.jsx
    │   ├── SkeletonGrid.jsx    # Placeholders de carregamento
    │   └── StateMessage.jsx    # Mensagens de vazio/erro/página inexistente
    ├── pages/
    │   ├── CharactersPage.jsx
    │   ├── EpisodesPage.jsx
    │   └── NotFoundPage.jsx
    └── styles/
        ├── variables.css   # Cores, tipografia, espaçamentos (tokens de design)
        └── global.css      # Estilos base, botões, grades e animações
```

### Fluxo de dados

```
Página (CharactersPage / EpisodesPage)
  ├─ useUrlFilters  → lê filtros e página da URL
  ├─ useApiResource → chama o service sempre que filtros/página mudam
  │     └─ characterService / episodeService → httpClient.getJson → Rick and Morty API
  └─ ResourceView   → mostra skeleton | erro | vazio | cards + Pagination
```

## Solução de problemas

| Problema | Solução |
| --- | --- |
| `'npm' não é reconhecido…` / `command not found: npm` | Instale o Node.js LTS em <https://nodejs.org/> e abra um **novo** terminal. |
| Erro do Vite sobre versão do Node.js | Atualize o Node.js para 20.19 ou superior (`node -v` para conferir). |
| A tela mostra "Sem sinal do multiverso" | Verifique a conexão com a internet e se <https://rickandmortyapi.com/api> abre no navegador. Depois clique em "Tentar novamente". |
| "Muitas requisições em pouco tempo" | A API limitou temporariamente as requisições. Aguarde alguns segundos e tente de novo. |
| A porta 5173 está ocupada | Use o endereço exibido no terminal (o Vite troca de porta automaticamente). |

## Uso de inteligência artificial

O desenvolvimento deste projeto teve assistência de IA (Claude, da Anthropic) na implementação do código, na revisão e na redação desta documentação. `[Primeiro pensei no escopo do projeto mesmo ultilizando uma API ainda precisaria pensar bem em como as estruturas poderiam ficar, depois organizei as pastas do projeto para nao haver nenhum problema de organizaçao, Ultilizei a I.a Claude para acelerar o processo de teste e de junçao dos arquivos, preparei o readme com todo o passo a passo enviei para um amigo para ele testar todo o procedimento e funcionou, professor obrigado por me fazer ficar 2 dias trabalhando com sono se eu perder o emprego boto a culpa no senhor, feliz natal e feliz ano novo.]`

##
OBS -  o git hub criou um arquivo readme mesmo sem eu pedir
OBS2 - o Sistemas de filtros da API esta com um leve bug na hora de pesquisar os filtros e necessario esperar 1 minuto pois caso aja troca continua do filtros pode aparecer mensagem de erro de nao encontrado ou falha na conexao, espero alguns segundos ou 1 minutos pode consultar todos os filtros normalmente.

## Licença

Distribuído sob a **Licença MIT**. Veja o arquivo [LICENSE](LICENSE).

Rick and Morty é uma marca de seus respectivos detentores. Este é um projeto acadêmico, sem fins comerciais e sem vínculo oficial com a série.
