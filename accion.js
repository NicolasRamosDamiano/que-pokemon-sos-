document.getElementById("boton").addEventListener("click", () => {
    const randomId = Math.floor(Math.random() * 898) + 1;
    fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`)
        .then(response => response.json())
        .then(data => {
            const stats = data.stats.map(stat => stat.base_stat);
            const totalStats = stats.reduce((a, b) => a + b, 0);
            let mensaje = "";
            if (totalStats < 400) {
                mensaje = "😂 Este Pokémon es horrible, Matate.";
            } else if (totalStats < 500) {
                mensaje = "😐 Es decente, ta bien.";
            } else if (totalStats < 550) {
                mensaje = "🔥 Buen Pokémon.";
            } else {
                mensaje = "💥 ¡Naaaaaa God, no?.";
            }
 

            document.getElementById("pokemonContainer").innerHTML = `
                <h2>${data.name.toUpperCase()}</h2>
                <img src="${data.sprites.front_default}" alt="${data.name}">
                <p>${mensaje}</p>
                
            `;
        })
        .catch(error => console.error("Error:", error));
});

