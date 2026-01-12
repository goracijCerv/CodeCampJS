const searchInput = document.getElementById('search-input');
const searchBnt = document.getElementById('search-button');
const creatureName = document.getElementById("creature-name");
const creatureId = document.getElementById("creature-id");
const creatureWeight = document.getElementById('weight');
const creatureHeight = document.getElementById('height');
const containerTypes = document.getElementById('types');
const specialAttackName = document.getElementById('special-attack-name');
const specialAttackDescription = document.getElementById('special-attack-description');
const hp = document.getElementById('hp')
const attack = document.getElementById('attack')
const defense = document.getElementById('defense');
const specialAttack = document.getElementById('special-attack');
const specialDefense = document.getElementById('special-defense');
const speed = document.getElementById('speed');


const fetchCreature = async (input) => {
    try {
        if (Number.isFinite(input) && (!Number.isInteger(input) && input <= 0)) {
            alert('id is not valid')
        }

        const res = await fetch(`https://rpg-creature-api.freecodecamp.rocks/api/creature/${input}`);
        const data = await res.json();
        containerTypes.innerHTML = ''
        const { id, name, weight, height, special, types, stats } = data
        //display data
        creatureName.textContent = `${name.toUpperCase()}`;
        creatureId.textContent = `#${id}`;
        creatureWeight.textContent = `Weight: ${weight}`;
        creatureHeight.textContent = `Height: ${height}`;

        containerTypes.innerHTML += types.map(({ name }) => `<span class="type ${name}">${name}</span>`).join('')

        specialAttackName.textContent = `${special.name}`;
        specialAttackDescription.textContent = `${special.description}`

        hp.textContent = stats[0].base_stat;
        attack.textContent = stats[1].base_stat;
        defense.textContent = stats[2].base_stat;
        specialAttack.textContent = stats[3].base_stat;
        specialDefense.textContent = stats[4].base_stat;
        speed.textContent = stats[5].base_stat


    } catch (error) {
        resetDisplay()
        console.error('Ocurrió un error', error);
        alert('Creature not found');
    }
}

const resetDisplay = () => {
    creatureName.textContent = ''
    creatureId.textContent = ''
    creatureWeight.textContent = '';
    creatureHeight.textContent = ''
    containerTypes.innerHTML = ''
    specialAttackName.textContent = ''
    specialAttackDescription.textContent = ''
    hp.textContent = ''
    attack.textContent = ''
    defense.textContent = ''
    specialAttack.textContent = ''
    specialDefense.textContent = ''
    speed.textContent = ''
}

searchBnt.addEventListener('click', () => {
    fetchCreature(searchInput.value.toLowerCase())
})

searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
        fetchCreature(searchInput.value.toLowerCase())
    }
})