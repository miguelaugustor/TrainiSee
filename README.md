
# TrainiSee

Plataforma mobile de gestão escolar desenvolvida com React Native e Expo, voltada para o gerenciamento de eletivas, alunos, professores, matrículas, aulas e frequências.

## Integrantes

| Nome | RA |
|---|---|
| Miguel Augusto | 00000855209 |
| João Emanuel | 00000855705 |

## Sobre o projeto

O TrainiSee tem como objetivo facilitar a gestão das atividades escolares, centralizando informações acadêmicas em uma única plataforma.

O aplicativo possui três perfis de acesso, com interfaces e funcionalidades específicas para administradores, professores e alunos.

## Funcionalidades

### Administrador

- Dashboard administrativo.
- Gerenciamento de alunos.
- Gerenciamento de professores.
- Gerenciamento de eletivas.
- Gerenciamento de matrículas.
- Gerenciamento de aulas e frequências.
- Criação e vinculação de contas escolares.
- Envio de convites por e-mail.
- Consulta de registros escolares.

### Professor

- Dashboard personalizado.
- Consulta de eletivas vinculadas.
- Consulta de turmas e matrículas.
- Gerenciamento de aulas autorizadas.
- Registro e acompanhamento de frequência.

### Aluno

- Dashboard personalizado.
- Consulta de eletivas.
- Consulta de matrículas.
- Consulta de aulas.
- Acompanhamento da frequência escolar.
- Acesso ao conteúdo e aos vídeos das eletivas.

### Funcionalidades gerais

- Login, logout e cadastro de usuários.
- Definição de senha por e-mail.
- Navegação personalizada por perfil.
- Gerenciamento de estado global.
- Tela Sobre.
- Telas individuais dos integrantes da equipe.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| React Native | Desenvolvimento mobile |
| Expo | Ambiente de desenvolvimento |
| Expo Router | Navegação entre telas |
| TypeScript | Tipagem estática |
| Zustand | Gerenciamento de estado global |
| Axios | Requisições HTTP |
| TanStack Query | Consultas, cache e mutations |
| React Native Paper | Componentes e estilização |
| Back4App | Backend e banco de dados |
| Parse Cloud Code | Regras de negócio e autorização |
| Expo SecureStore | Armazenamento seguro da sessão em dispositivos móveis |
| Git e GitHub | Versionamento de código |

## Entidades do sistema

O projeto possui seis entidades escolares principais:

- Aluno
- Professor
- Eletiva
- Matrícula
- Aula
- Frequência

Além dessas entidades, o sistema utiliza a classe de usuários do Parse para autenticação e controle de acesso.

As operações de remoção de alunos, professores, eletivas e aulas utilizam arquivamento lógico (soft delete), preservando os registros escolares.

## Relacionamentos

- Professor e Eletiva.
- Eletiva e Aula.
- Aluno e Matrícula.
- Eletiva e Matrícula.
- Aluno e Frequência.
- Aula e Frequência.
- Aluno e Usuário.
- Professor e Usuário.

## Requisitos acadêmicos

| Requisito | Situação |
|---|---|
| Expo Router | Implementado |
| Gerenciamento de estado global | Implementado |
| Tela Home | Implementado |
| Tela Sobre | Implementado |
| Tela individual por integrante | Implementado |
| Componentes interativos | Implementado |
| Axios e TanStack Query | Implementado |
| CRUD de quatro entidades | Implementado no código |
| Dois relacionamentos entre entidades | Implementado |
| Login, logout e sign up | Implementado |
| UI Kit compatível com Expo | Implementado |
| Backend Express da disciplina AOS | Substituído pelo Back4App |

A equipe optou pela utilização do Back4App como solução de backend, considerando que os integrantes já concluíram a disciplina de AOS.

## Como executar o projeto

### 1. Clone o repositório

Clone o repositório e acesse a pasta do projeto pelo terminal.

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
EXPO_PUBLIC_BACK4APP_APP_ID=seu-application-id
EXPO_PUBLIC_BACK4APP_CLIENT_KEY=sua-client-key
```

Utilize as credenciais de cliente fornecidas pelo Back4App.

Nunca inclua a Master Key no frontend ou no repositório.

### 4. Inicie o aplicativo

```bash
npx expo start --clear
```

Escaneie o QR Code utilizando o Expo Go.

Para executar no navegador:

```bash
npm run web
```

### 5. Verifique a tipagem

```bash
npx tsc --noEmit
```

## Estrutura do projeto

```text
trainisee/
├── src/
│   ├── app/
│   │   ├── (tabs)/
│   │   └── equipe/
│   ├── components/
│   ├── features/
│   │   ├── alunos/
│   │   ├── professores/
│   │   ├── eletivas/
│   │   ├── matriculas/
│   │   ├── aulas/
│   │   ├── escola/
│   │   └── equipe/
│   └── theme.ts
├── back4app/
│   ├── cloud/
│   └── schema.cjs
├── app.json
├── package.json
└── README.md
```

## Divisão do trabalho

### Miguel Augusto

- Desenvolvimento e aprimoramento do CRUD de eletivas.
- Implementação dos campos de conteúdo, carga horária e vídeo.
- Estilização das interfaces.
- Gerenciamento de estado global e integração com API.
- Gerenciamento de acessos escolares.
- Implementação da criação automática de contas e convites.
- Desenvolvimento da área de professores.
- Navegação personalizada por perfil.
- Dashboards de administrador, professor e aluno.
- Testes funcionais e documentação.

### João Emanuel

- Desenvolvimento inicial das telas Home, Sobre e Equipe.
- Desenvolvimento do cadastro de alunos.
- Configuração do backend no Back4App.
- Implementação das entidades e relacionamentos.
- Configuração das permissões de acesso.
- Integração entre frontend e backend.
- Configuração do serviço de envio de e-mails.
- Publicação do Cloud Code.

## Links da entrega

- Aplicativo publicado no Expo: pendente.
- Vídeo de demonstração no YouTube: pendente.
- Apresentação em PDF: pendente.

---

TrainiSee © 2026 — Projeto acadêmico de desenvolvimento mobile.
