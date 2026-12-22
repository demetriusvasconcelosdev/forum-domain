# Fórum de perguntas

Model forum questions, replies and accepted answers with author permissions.

## Run locally

Use Node 24. Run `npm install` and `npm test`.

A standalone domain exercise. No web server or database. Import Question from src/domain/question.js and use reply and accept.

## Project structure

The question module encapsulates state transitions. The forum service takes a map-like repository.

## Verification

Run `npm test`.

<!-- fluxo -->
## Regras de negócio

A [entidade Question](src/domain/question.js) exige autor, título e conteúdo. A resposta exige autor e texto. Espaços isolados não são aceitos como texto. Tanto a pergunta quanto a resposta recebem um identificador próprio.

A seleção da resposta aceita exige a identidade do autor da pergunta e o ID de uma resposta daquela pergunta. Uma tentativa inválida lança `Not allowed` antes de mudar a seleção. Uma nova seleção válida substitui o ID anterior.

## Exemplo de execução

A pergunta recebe uma resposta com identificador próprio. O teste verifica que o autor da resposta não pode aceitá-la em nome de quem perguntou. O autor da pergunta escolhe a resposta aceita. A regra é exercitada diretamente no domínio JavaScript.

![Teste da autorização para aceitar uma resposta](docs/fluxo/1.png)
<!-- /fluxo -->
