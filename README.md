# Elos — Conectando quem cuida, transformando quem cresce

## Sobre o projeto

O **Elos** é uma plataforma digital desenvolvida com o objetivo de facilitar a comunicação e o acompanhamento de pessoas neurodivergentes, conectando psicólogos, instituições de ensino e responsáveis em um ambiente integrado.

A proposta é centralizar informações, facilitar a troca de orientações e promover uma colaboração mais eficiente entre os envolvidos no desenvolvimento e acompanhamento dos alunos.

## Objetivo

Desenvolver uma solução tecnológica que contribua para uma comunicação mais organizada, acessível e eficiente entre os profissionais, instituições de ensino e familiares, promovendo um acompanhamento multidisciplinar.

## Funcionalidades

A plataforma contempla os seguintes módulos:

- **Autenticação:** login, cadastro e recuperação de senha.
- **Dashboard:** painel com informações e atividades relevantes.
- **Gestão de alunos:** cadastro, acompanhamento e histórico.
- **Comunicação:** troca de mensagens entre os participantes.
- **Relatórios:** registros e acompanhamento da evolução.
- **Agenda:** organização de consultas, reuniões e compromissos.
- **Notificações:** avisos e atualizações do sistema.
- **Documentos:** compartilhamento e organização de arquivos.
- **Gestão de usuários:** gerenciamento de contas e permissões.
- **Configurações:** preferências e personalização da plataforma.
- **Segurança e auditoria:** controle de acesso e registro de atividades.

## Perfis de acesso

O sistema possui quatro perfis principais:

1. **Administrador:** gerenciamento geral da plataforma e dos usuários.
2. **Psicólogo:** acompanhamento dos alunos, registros e relatórios.
3. **Escola:** acompanhamento educacional e comunicação com os envolvidos.
4. **Responsáveis:** acesso às informações compartilhadas e acompanhamento dos alunos vinculados.

## Tecnologias

### Front-end
- Angular 22
- TypeScript
- HTML5
- CSS3

### Back-end
- Node.js

### Ferramentas
- Visual Studio Code
- Git e GitHub
- Figma

## Estrutura do projeto

```text
src/
└── app/
    ├── core/
    │   ├── guards/
    │   ├── interceptors/
    │   ├── models/
    │   └── services/
    │
    ├── shared/
    │   ├── components/
    │   ├── directives/
    │   └── pipes/
    │
    ├── layouts/
    │   ├── auth-layout/
    │   └── main-layout/
    │
    └── features/
        ├── autenticacao/
        ├── dashboard/
        ├── alunos/
        ├── comunicacao/
        ├── relatorios/
        ├── agenda/
        ├── notificacoes/
        ├── documentos/
        ├── usuarios/
        ├── configuracoes/
        └── seguranca/
```

## Identidade visual

A identidade visual do Elos busca transmitir acolhimento, confiança, inclusão e profissionalismo.

**Paleta de cores:**
- Azul petróleo: `#174B58`
- Turquesa: `#2B9EAD`
- Verde: `#83A94D`
- Roxo: `#9864A7`
- Cinza claro: `#F7F8FA`
- Azul escuro: `#0F2D3A`

**Tipografia:** Montserrat.

A interface prevê responsividade para desktop, tablet e dispositivos móveis, além de suporte a temas claro e escuro.

## Design do projeto

Protótipo e identidade visual desenvolvidos no Figma:

[Visualizar projeto Elos no Figma](https://www.figma.com/design/IM0wRbfvf03UYXAJdu5ERh/Sem-t%C3%ADtulo?node-id=0-1)

## Desenvolvimento

O projeto está sendo desenvolvido de forma colaborativa, utilizando Git e GitHub para controle de versão e organização das atividades.

Estratégia de branches:
- `main`: versão estável.
- `develop`: integração das funcionalidades.
- `feature/*`: desenvolvimento de funcionalidades específicas.

## Segurança e privacidade

O Elos considera os princípios da Lei Geral de Proteção de Dados (LGPD), priorizando a privacidade, o controle de acesso e a proteção das informações dos usuários.

As permissões devem respeitar as responsabilidades de cada perfil, especialmente no tratamento de informações pessoais e sensíveis.

## Status do projeto

Em desenvolvimento.

---

**Elos — Conectando quem cuida, transformando quem cresce.**
