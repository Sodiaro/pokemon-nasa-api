function getPokemon() {
	const name = document.getElementById("pokemonInput").value.toLowerCase();
	const result = document.getElementById("pokemonResult");

	fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
		.then((res) => {
			if (!res.ok) throw new Error("Pokémon not found");
			return res.json();
		})
		.then((data) => {
			const abilities = data.abilities.map((a) => a.ability.name).join(", ");

			result.innerHTML = `
        <h3>${data.name}</h3>
        <img src="${data.sprites.front_default}" />
        <p><strong>Abilities:</strong> ${abilities}</p>
      `;
		})
		.catch(() => {
			result.innerHTML = `<p>Pokémon not found.</p>`;
		});
}



const NASA_API_KEY = "DEMO_KEY";

function getApod() {
	const result = document.getElementById("apodResult");

	fetch(`https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}`)
		.then((res) => res.json())
		.then((data) => {
			result.innerHTML = `
        <h3>${data.title}</h3>
        <img src="${data.url}" />
        <p>${data.explanation}</p>
        <small>${data.date}</small>
      `;
		});
}
