# EC01 - Gerenciamento de Alunos (DevTech Academy)

## 📚 Descrição

Sistema simples em HTML e JavaScript para cadastrar, listar, editar e excluir alunos, além de gerar relatórios.

## ⚙️ Funcionalidades

- Cadastro de alunos (nome, idade, curso, nota)
- Edição e exclusão
- Relatórios:
  - Alunos aprovados
  - Média de notas
  - Média de idades
  - Ordem alfabética
  - Quantidade por curso

## 🧱 Tecnologias

- HTML
- JavaScript (DOM, Classes, Arrow Functions)
- Docker (Nginx)

## 🐳 Como rodar com Docker

```bash
docker build -t ec01-alunos .
docker run -d -p 8080:80 ec01-alunos
```
