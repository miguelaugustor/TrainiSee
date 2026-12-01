# TrainiSee

Aplicativo mobile de gestão escolar que centraliza informações acadêmicas e administrativas, oferecendo uma experiência personalizada para administradores, professores e alunos.

## Integrantes

| Nome | RA |
|---|---|
| Miguel Augusto | 00000855209 |
| João Emanuel | 00000855705 |

## Acesse o aplicativo

O TrainiSee está publicado via EAS Update para Android e iOS.

[**Acessar o TrainiSee no Expo Go**](https://expo.dev/preview/update?message=TrainiSee+-+Entrega+final&updateRuntimeVersion=exposdk%3A58.0.0&createdAt=2026-12-01T23%3A34%3A41.451Z&slug=exp&projectId=3081df6a-a124-4e93-9800-36d0dae3f06a&group=dbe54218-efa6-45ef-9fe3-c2f40dcd7da3)

Escaneie o QR Code utilizando o Expo Go:

<img src="./eas-update.svg" width="250" alt="QR Code do TrainiSee">

## Funcionalidades

- Login, cadastro e logout.
- Dashboards personalizados por perfil.
- Gerenciamento de alunos e professores.
- Gerenciamento de eletivas.
- Controle de matrículas, aulas e frequência.
- Criação e vinculação de contas escolares.
- Envio de convites por e-mail.
- Controle de permissões.
- Tela Sobre e páginas individuais dos integrantes.

## Tecnologias utilizadas

- React Native
- Expo
- Expo Router
- TypeScript
- React Native Paper
- Zustand
- Axios
- TanStack Query
- Back4App
- Parse Cloud Code
- Expo SecureStore
- EAS Update

## Entidades e relacionamentos

O sistema possui seis entidades:

- Aluno
- Professor
- Eletiva
- Matrícula
- Aula
- Frequência

### Relacionamentos

- Aula — Eletiva
- Matrícula — Aluno
- Matrícula — Eletiva
- Frequência — Aluno
- Frequência — Aula

## Requisitos implementados

- ✅ Navegação com Expo Router.
- ✅ Gerenciamento de estado global com Zustand.
- ✅ Telas Home e Sobre.
- ✅ Tela individual para cada integrante.
- ✅ Componentes interativos.
- ✅ UI Kit React Native Paper.
- ✅ Integração com API REST utilizando Axios.
- ✅ Gerenciamento de requisições com TanStack Query.
- ✅ CRUD de pelo menos quatro entidades.
- ✅ Pelo menos dois relacionamentos.
- ✅ Login, logout e cadastro.
- ✅ Testes dos CRUDs realizados.
- ✅ Publicação OTA.
- ✅ QR Code validado no Expo Go.

## Adaptação técnica

O servidor Express previsto na proposta original foi substituído pelo Back4App, considerando que ambos os integrantes já cursaram a disciplina de AOS.

A solução utiliza API REST, Parse Server e Cloud Code para integração, persistência de dados e implementação das regras de negócio.

## Contribuições individuais

### Miguel Augusto

- Configuração inicial do projeto.
- CRUD de eletivas e integração com Back4App.
- Gerenciamento de estado global e sessão.
- Gerenciamento de acessos de alunos e professores.
- Criação e vinculação de contas escolares.
- Envio de convites por e-mail.
- Dashboards personalizados.
- Navegação por perfil.
- Tela de login dedicada.
- Estilização e reformulação visual.
- Telas Sobre, equipe e documentação.
- Publicação da versão final via EAS Update.

### João Emanuel

- Configuração inicial do Back4App.
- CRUD de alunos.
- Cadastro de professores.
- Gerenciamento de matrículas.
- Implementação de aulas e frequência.
- Configuração dos perfis e permissões.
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

```bash
git clone https://github.com/miguelaugustor/TrainiSee.git
cd TrainiSee
npm install
```

Crie um arquivo `.env` utilizando o `.env.example` como referência:

```env
EXPO_PUBLIC_BACK4APP_APP_ID=
EXPO_PUBLIC_BACK4APP_CLIENT_KEY=
```

Preencha as variáveis com as credenciais públicas do projeto Back4App.

Inicie o aplicativo:

```bash
npx expo start
```

Escaneie o QR Code exibido no terminal.

## Melhorias futuras

- Notificações inteligentes.
- Ampliação dos relatórios e indicadores acadêmicos.
- Comunicação integrada entre alunos, professores e administração escolar.

## Vídeo demonstrativo

Confira a demonstração do TrainiSee, apresentando suas principais funcionalidades, interfaces e operações de CRUD.

[▶ Assistir à demonstração no YouTube](https://youtu.be/H4PJaBx-n8w)

## Publicação

| Informação | Detalhes |
|---|---|
| Organização Expo | joao-emanuels-team |
| Projeto | TrainiSee |
| Versão | 1.0.0 |
| Branch de publicação | production |
| Plataformas | Android e iOS |
| Distribuição | EAS Update |

[Visualizar publicação no Expo](https://expo.dev/accounts/joao-emanuels-team/projects/trainisee/updates/dbe54218-efa6-45ef-9fe3-c2f40dcd7da3)

---

Projeto acadêmico desenvolvido por Miguel Augusto e João Emanuel.
