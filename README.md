# How You Doing? English — Landing + Plataforma (demo)

Front-end demonstrativo para a escola **How You Doing? · English with Rafaella**.
HTML, CSS e JS puros. Sem build, sem backend: os dados ficam no `localStorage` do navegador.

## Como abrir

Abra `index.html` no navegador (duplo clique já funciona) ou sirva a pasta:

```bash
python3 -m http.server 8000
```

## Páginas

- `index.html` — landing page
  - Cursor customizado com rastro de estrelas, botões magnéticos, cards com tilt 3D
  - Barra de progresso, parallax, texto que acende palavra a palavra, seção "Método" com scroll horizontal
  - **Teste de nível**: 10 perguntas → Básico, Intermediário ou Avançado (abre também por `index.html#teste`)
- `plataforma.html` — sistema de ensino, com login demo de 3 perfis:
  - **Admin**: visão geral, engajamento por turma, usuários (ativar/desativar, "ver como"), turmas, logs, configurações, restaurar dados
  - **Professora**: turmas por nível e ano, atividades com prazo, anexos (PDF, Word, foto, vídeo, áudio, link) e formato de resposta pedido, correção (nota + feedback), mural com canal geral ou por turma (fixar, reações, comentários), alunos
  - **Aluno**: atividades pendentes/entregues/corrigidas, entrega com texto, arquivos e **áudio gravado no navegador**, XP, mural, ranking da turma, progresso e conquistas (mostra o resultado do teste de nível do site)

- **Todos os perfis**: página *Meu perfil* (clique no seu nome no menu): foto por upload ou câmera, dados pessoais, tema claro/escuro/automático, tamanho do texto, animações, notificações e troca de senha
- **Primeiro acesso**: a professora cadastra o e-mail do aluno; no login o aluno clica em "Primeiro acesso" (card gira), cria a senha e confirma um código de 6 dígitos. Teste com `sofia.ribeiro@email.com`. Senha dos outros perfis: `demo1234`

Arquivos anexados ficam no IndexedDB do navegador (demo). Em produção, isso vira upload para um storage (S3, Supabase, etc.).
A gravação de áudio precisa de HTTPS (GitHub Pages ok) ou `localhost`.

## Estrutura

```
index.html
plataforma.html
assets/css/base.css      tokens, botões, cursor
assets/css/landing.css   landing + quiz
assets/css/app.css       plataforma
assets/js/fx.js          logo, cursor, magnetic, tilt, toast, confetti
assets/js/main.js        interações da landing
assets/js/quiz.js        teste de nível
assets/js/app.js         plataforma (dados de exemplo + views)
```

Planos e método vêm dos destaques do Instagram. Depoimentos e números da landing são ilustrativos.
