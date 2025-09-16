const btn = document.getElementById("search-button");
const input = document.getElementById("search-input");
const container = document.querySelector(".container");
const creatureNameSpan = document.getElementById("creature-name");
const creatureId = document.getElementById("creature-id");
const creatureWeight = document.getElementById("weight");
const creatureHeight = document.getElementById("height");
const typesContainer = document.getElementById("types");
const specialSpan = document.getElementById("special-name");
const descriptionSpan = document.getElementById("description");
const hp = document.getElementById("hp");
const attack = document.getElementById("attack");
const defense = document.getElementById("defense");
const specialAttack = document.getElementById("special-attack");
const specialDefense = document.getElementById("special-defense");
const speed = document.getElementById("speed");


const search = async () => {
    const creatureNameOrId = input.value.toLowerCase();

   try {
     const creaturesNameOrId = await fetch(`https://rpg-creature-api.freecodecamp.rocks/api/creature/${creatureNameOrId}`);
      
     const creature = await creaturesNameOrId.json();
     const {id, 
        name:creatureName, 
        weight, 
        height, 
        special: { name:specialName, description} = {},    
        stats,
        types
     } = creature;

     const statsArr = [];

     stats.forEach(({name: statName, base_stat }) => {
      statsArr.push(base_stat);
     });

   creatureNameSpan.textContent = `${creatureName}`;
   creatureId.textContent = `#${id}`;
   creatureWeight.textContent = `weight: ${weight}`;
   creatureHeight.textContent = `height: ${height}`;
   specialSpan.textContent = `${specialName}`;
   descriptionSpan.textContent = `${description}`;
   hp.textContent = ` ${statsArr[0]}`;
   attack.textContent = ` ${statsArr[1]}`;
   defense.textContent = ` ${statsArr[2]}`;
   specialAttack.textContent = ` ${statsArr[3]}`;
   specialDefense.textContent = ` ${statsArr[4]}`;
   speed.textContent = `  ${statsArr[5]}`;

    typesContainer.innerHTML = types.map(obj => `<span id="types-span" class="type-${obj.name}">${obj.name}</span>`).join('');

     }
   catch(err) {
     reset();
     alert("Creature Not Found");
    console.log(`Creature Not Found ${err}`);
   }
}

const reset = () => {
   
  creatureNameSpan.textContent =``;
   creatureId.textContent =``;
   creatureWeight.textContent =``;
   creatureHeight.textContent =``;
   specialSpan.textContent =``;
   descriptionSpan.textContent =``;
   hp.textContent =``;
   attack.textContent =``;
   defense.textContent =``;
   specialAttack.textContent = ``;
   specialDefense.textContent =``;
   speed.textContent = ``;
   typesContainer.innerHTML =``;
};

btn.addEventListener("click", (e) => {
  e.preventDefault();
  search();
});