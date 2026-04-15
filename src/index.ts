type PaginaParams = {
  pagina: number;
  tamanho: number;
};

type Pagina<T> = {
  itens: T[];
  total: number;
};

function filtrarEPaginar<T>(
  data: T[],
  filterFn: (item: T) => boolean,
  params: PaginaParams
): Pagina<T> {
  const { pagina, tamanho } = params;

  if (pagina < 1 || tamanho < 1) {
    throw new Error("Página e tamanho devem ser maiores que 0");
  }

  const filtrados = data.filter(filterFn);
  const total = filtrados.length;

  const inicio = (pagina - 1) * tamanho;
  const fim = inicio + tamanho;

  const itens = filtrados.slice(inicio, fim);

  return {
    itens,
    total,
  };
}

// ===== EXEMPLO =====

type Usuario = {
  id: number;
  nome: string;
  idade: number;
};

const usuarios: Usuario[] = [
  { id: 1, nome: "Ana", idade: 25 },
  { id: 2, nome: "Bruno", idade: 30 },
  { id: 3, nome: "Carlos", idade: 22 },
  { id: 4, nome: "Ana Paula", idade: 28 },
  { id: 5, nome: "João", idade: 35 },
];

const resultado = filtrarEPaginar<Usuario>(
  usuarios,
  (user) => user.nome.toLowerCase().includes("ana"),
  { pagina: 1, tamanho: 2 }
);

console.log(resultado);