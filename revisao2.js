let produtos = ["arroz", "feijao", "macarrao", "batata", "ameixa", "abobora"];
let letra = "a";
const resultado = produtos.filter((produto) => produto.startsWith(letra));
console.log(resultado);
