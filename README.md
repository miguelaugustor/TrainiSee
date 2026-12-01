# TrainiSee

Aplicativo mobile de gestão escolar desenvolvido para centralizar informações acadêmicas e administrativas, oferecendo uma experiência personalizada para administradores, professores e alunos.

## Integrantes

| Nome | RA |
|---|---|
| Miguel Augusto | 00000855209 |
| João Emanuel | 00000855705 |

## Acesse o aplicativo

O TrainiSee está publicado através do EAS Update, com suporte para Android e iOS.

**[Acessar TrainiSee pelo Expo](https://expo.dev/preview/update?message=TrainiSee+-+Entrega+final&updateRuntimeVersion=exposdk%3A58.0.0&createdAt=2026-12-01T23%3A34%3A41.451Z&slug=exp&projectId=3081df6a-a124-4e93-9800-36d0dae3f06a&group=dbe54218-efa6-45ef-9fe3-c2f40dcd7da3)**

Escaneie o QR Code abaixo utilizando um dispositivo com o Expo Go instalado.

![QR Code do TrainiSee](./eas-update.svg)

## Sobre o projeto

O TrainiSee busca simplificar a gestão escolar por meio da centralização de cadastros, eletivas, matrículas, aulas e frequência, disponibilizando funcionalidades específicas de acordo com o perfil de cada usuário.

## Funcionalidades

- Autenticação, cadastro e encerramento de sessão.
- Dashboards personalizados por perfil.
- Gerenciamento de alunos e professores.
- Gerenciamento de eletivas.
- Controle de matrículas.
- Gerenciamento de aulas e frequência.
- Criação e vinculação de contas escolares.
- Envio de convites por e-mail.
- Controle de permissões.
- Tela Sobre e páginas individuais dos integrantes.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| React Native | Desenvolvimento mobile |
| Expo | Desenvolvimento e distribuição |
| Expo Router | Navegação |
| TypeScript | Tipagem |
| React Native Paper | Componentes e interface |
| Zustand | Gerenciamento de estado global |
| Axios | Comunicação com a API REST |
| TanStack Query | Gerenciamento de dados e requisições |
| Back4App | Back-end e persistência de dados |
| Parse Cloud Code | Regras de negócio |
| Expo SecureStore | Armazenamento seguro da sessão |
| EAS Update | Publicação OTA |

## Entidades

- Aluno
- Professor
- Eletiva
- Matrícula
- Aula
- Frequência

### Relacionamentos

- Aula e Eletiva.
- Matrícula e Aluno.
- Matrícula e Eletiva.
- Frequência e Aluno.
- Frequência e Aula.

## Requisitos implementados

- [x] Navegação com Expo Router.
- [x] Gerenciamento de estado global.
- [x] Telas Home e Sobre.
- [x] Tela individual para cada integrante.
- [x] Componentes interativos.
- [x] UI Kit compatível com React Native.
- [x] Integração com API REST utilizando Axios.
- [x] Gerenciamento de requisições com TanStack Query.
- [x] CRUD de pelo menos quatro entidades.
- [x] Implementação de pelo menos dois relacionamentos.
- [x] Login, logout e cadastro.
- [x] Testes dos CRUDs.
- [x] Publicação OTA.
- [x] QR Code validado no Expo Go.

## Adaptação técnica

O servidor Express previsto na proposta original foi substituído pelo Back4App, considerando que ambos os integrantes já cursaram a disciplina de AOS.

A comunicação com o back-end é realizada através de API REST, utilizando Parse Server e Cloud Code para persistência de dados e implementação das regras de negócio.

## Contribuições individuais

### Miguel Augusto

- Configuração inicial do projeto com Expo Router, React Native Paper e Zustand.
- Desenvolvimento do CRUD de eletivas.
- Integração das eletivas com o Back4App.
- Gerenciamento de estado global e sessão.
- Gerenciamento de acessos de alunos e professores.
- Criação e vinculação de contas escolares.
- Implementação do envio de convites.
- Desenvolvimento dos dashboards personalizados.
- Personalização da navegação por perfil.
- Desenvolvimento da tela de login dedicada.
- Estilização e reformulação visual do aplicativo.
- Atualização das telas Sobre, equipe e documentação.

### João Emanuel

- Configuração e integração inicial do Back4App.
- Desenvolvimento do CRUD de alunos.
- Desenvolvimento do cadastro de professores.
- Implementação do gerenciamento de matrículas.
- Implementação das funcionalidades de aulas e frequência.
- Configuração dos perfis e permissões de acesso.
- Correções nos cadastros e autenticação.
- Ajustes no fluxo de eletivas.
- Preparação do aplicativo para publicação no Expo Go.

## Executando localmente

### Pré-requisitos

- Node.js
- npm
- Git
- Expo Go

### Instalação

Clone o repositório:

`git clone https://github.com/miguelaugustor/TrainiSee.git`

Acesse a pasta do projeto:

`cd TrainiSee`

Instale as dependências:

`npm install`

Crie um arquivo `.env` na raiz do projeto, utilizando o `.env.example` como referência.

Configure as variáveis:

`EXPO_PUBLIC_BACK4APP_APP_ID`

`EXPO_PUBLIC_BACK4APP_CLIENT_KEY`

Inicie o aplicativo:

`npx expo start`

Escaneie o QR Code exibido no terminal utilizando o Expo Go.

## Melhorias futuras

- Notificações inteligentes.
- Ampliação dos relatórios e indicadores acadêmicos.
- Comunicação integrada entre alunos, professores e administração escolar.

## Vídeo demonstrativo

[Inserir link do vídeo no YouTube]

## Publicação

- Organização Expo: joao-emanuels-team
- Projeto: TrainiSee
- Branch de publicação: production
- Versão: 1.0.0
- Plataformas: Android e iOS
- Distribuição: EAS Update

[Publicação oficial no Expo](https://expo.dev/accounts/joao-emanuels-team/projects/trainisee/updates/dbe54218-efa6-45ef-9fe3-c2f40dcd7da3)

---

Projeto acadêmico desenvolvido por Miguel Augusto e João Emanuel.
