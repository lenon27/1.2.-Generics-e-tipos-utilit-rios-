## Filtrar e Paginar com TypeScript

Este projeto demonstra a implementação de uma função genérica em TypeScript para filtrar e paginar dados de forma reutilizável e tipada.

## Tecnologias
 TypeScript
 Node.js

## Conceitos aplicados
 Generics (`<T>`)
 Tipagem forte (sem uso de `any`)
 Funções de alta ordem (callback)
 Paginação de dados

## Função principal

```ts
function filtrarEPaginar<T>(
  data: T[],
  filterFn: (item: T) => boolean,
  params: PaginaParams
): Pagina<T>

## Parâmetros
data: array de dados
filterFn: função de filtro
params: objeto com:
pagina: número de página
tamanho: quantidade de itens por página 

## RETORNO
{
  itens: T[];
  total: number;
}

## EXEMPLO DE USO
const resultado = filtrarEPaginar<Usuario>(
  usuarios,
  (user) => user.nome.toLowerCase().includes("ana"),
  { pagina: 1, tamanho: 2 }
);

## COMO RODAR O PROJETO 
npm install
npm run dev

## SAIDA ESPERADA 
{
  "itens": [
    { "id": 1, "nome": "Ana", "idade": 25 },
    { "id": 4, "nome": "Ana Paula", "idade": 28 }
  ],
  "total": 2
}

## AUTOR 
Desenvolvido e corrigido por lenon M. Lacerda

