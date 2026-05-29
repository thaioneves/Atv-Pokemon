const pokemons = [];

let quantidade = Number(prompt("Quantos Pokémons deseja cadastrar hoje?"));

for (let i = 0; i < quantidade; i++) {

    const pokemon = {
        nome: prompt("Nome do Pokémon:"),
        tipo: prompt("Tipo do Pokémon:"),
        nivel: Number(prompt("Nível do Pokémon:")),
        hp: Number(prompt("HP do Pokémon:")),
        ataque: Number(prompt("Ataque do Pokémon:"))
    };

    pokemons.push(pokemon);
}

console.log("LISTA DOS POKÉMONS:");

pokemons.forEach(function(pokemon, indice) {

    console.log("Pokémon " + (indice + 1));
    console.log("Nome: " + pokemon.nome);
    console.log("Tipo: " + pokemon.tipo);
    console.log("Nível: " + pokemon.nivel);
    console.log("HP: " + pokemon.hp);
    console.log("Ataque: " + pokemon.ataque);

    alert(
        "Pokémon " + (indice + 1) + "\n\n" +
        "Nome: " + pokemon.nome + "\n" +
        "Tipo: " + pokemon.tipo + "\n" +
        "Nível: " + pokemon.nivel + "\n" +
        "HP: " + pokemon.hp + "\n" +
        "Ataque: " + pokemon.ataque
    );

});