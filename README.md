# Voz Ativa — Grêmio Estudantil

Aplicativo de comunicação entre **estudantes e o grêmio estudantil**: comunicados,
eventos, jornal do grêmio, enquetes e uma central de participação para enviar
sugestões, propor eventos, relatar problemas, pedir reunião e muito mais.

Este projeto é o **TCC (Trabalho de Conclusão de Curso)** de
**Kauã Silva de Souza Levino**, Técnico em Desenvolvimento de Sistemas
(Escola Estadual Parque dos Servidores, conclusão em 2026).

> **Sua voz constrói uma escola melhor.**
>
> **▶ Demonstração online:** https://kauaserv1d.github.io/voz-ativa/ (modo demonstração, sem servidor — cadastre-se e teste no navegador)

## Funcionalidades

- **Cadastro e login** de estudantes (nome, e-mail institucional e RA),
  com senha armazenada com `password_hash` e sessão no servidor;
- **Onboarding**: turma, série, curso, período e interesses do estudante;
- **Início** com atalhos e campo rápido de sugestão;
- **Comunicados** do grêmio;
- **Eventos e agenda** com calendário e marcação de interesse;
- **Jornal do Grêmio** (vídeos, notícias, projetos e eventos);
- **Central de Participação**: enviar sugestão, propor evento, enviar pauta
  para o jornal, participar de projeto, relatar problemas, ser voluntário,
  pedir reunião e enviar conteúdo — com acompanhamento de status
  (*Em análise, Em andamento, Aprovada, Não aprovada*);
- **Enquetes** com voto registrado por usuário;
- **Projetos, equipe, perfil**, tema escuro e texto maior (acessibilidade);
- **Responsivo de verdade**: navegação inferior no celular, grade adaptada
  no tablet e **menu lateral + layout amplo no computador**.

## Tecnologias

- **Front-end:** HTML5, CSS3 e JavaScript (sem framework);
- **Back-end:** PHP 8 com PDO;
- **Banco de dados:** MySQL (via XAMPP no ambiente local);
- **API:** endpoints PHP que respondem em JSON, consumidos pelo front-end
  com `fetch`.

## Como rodar localmente (XAMPP)

1. Instale e abra o **XAMPP** e inicie **Apache** e **MySQL**;
2. Copie esta pasta para `C:\xampp\htdocs\voz-ativa`
   (ou clone o repositório dentro de `htdocs`);
3. Abra `http://localhost/phpmyadmin`, vá em **Importar** e selecione o
   arquivo [`database.sql`](database.sql) — ele cria o banco `voz_ativa`,
   as tabelas e as enquetes de exemplo;
4. Copie `api/config.example.php` para `api/config.php` e ajuste usuário e
   senha do MySQL se necessário (no XAMPP o padrão é `root` sem senha);
5. Acesse `http://localhost/voz-ativa` no navegador, crie sua conta e use.

## Modo demonstração (GitHub Pages)

O GitHub Pages **não executa PHP**, então a versão publicada lá roda em
**modo demonstração**: o front-end detecta que a API não responde e guarda
cadastro, solicitações e votos apenas no `localStorage` do navegador.
Para o funcionamento completo, com cadastro e dados no MySQL, rode o
projeto em um servidor com PHP (como o XAMPP, acima).

## Estrutura do projeto

```
voz-ativa/
├── index.html              # Página principal
├── assets/
│   ├── css/styles.css      # Visual roxo/escuro + layout responsivo
│   └── js/app.js           # Telas, navegação e consumo da API
├── api/
│   ├── config.example.php  # Exemplo de configuração do banco
│   ├── db.php              # Conexão PDO, sessão e utilidades
│   ├── register.php        # Cadastro (senha com password_hash)
│   ├── login.php           # Login com sessão
│   ├── logout.php          # Encerrar sessão
│   ├── me.php              # Usuário logado / detecção do servidor
│   ├── profile.php         # Atualizar perfil e interesses
│   ├── requests.php        # Solicitações da Central de Participação
│   └── polls.php           # Enquetes e votos
├── database.sql            # Criação do banco e das tabelas
└── README.md
```

## Banco de dados

| Tabela         | O que guarda                                            |
| -------------- | ------------------------------------------------------- |
| `users`        | Cadastro do estudante, hash da senha e perfil           |
| `requests`     | Solicitações enviadas ao grêmio e seus status           |
| `polls`        | Enquetes                                                |
| `poll_options` | Opções de cada enquete                                  |
| `poll_votes`   | Voto de cada usuário em cada enquete                    |

## Autor

**Kauã Silva de Souza Levino** — Técnico em Desenvolvimento de Sistemas

- GitHub: [github.com/kauaServ1d](https://github.com/kauaServ1d)
- LinkedIn: [linkedin.com/in/kauã-silva-de-souza-levino-679a1b322](https://www.linkedin.com/in/kau%C3%A3-silva-de-souza-levino-679a1b322)
