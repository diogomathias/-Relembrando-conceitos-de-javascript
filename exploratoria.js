const usuario = {
    nome : "Diogo",
    idade: 20,
    email: "diogomathias@gmail.com",
    ativo: true
}

console.log(usuario.nome);

console.log(usuario.email);

if (usuario.idade >= 18) {
    console.log("Maior de idade");
}else {
    console.log("Menor de idade");
}
