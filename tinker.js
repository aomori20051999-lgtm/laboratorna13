
const player = {
    name: "Tinker",
    health: 600,
    attack: 150
};

const creep = {
    name: "Dire Creep",
    health: 650,
    attack: 50
};

const inventory = [
    "Boots of Travel",
    "Blink Dagger",
    "Soul Ring"
];

function attack() {
    console.log("Tinker использует Laser");
    creep.health -= player.attack;
    console.log("Здоровье крипа:", creep.health, "HP");
}

function creepAttack() {
    console.log("Dire Creep атакует Tinker");
    player.health -= creep.attack;
    console.log("Здоровье Tinker:", player.health, "HP");
}

function showStatus() {
    console.log("Tinker:", player.health, "HP");
    console.log("Dire Creep:", creep.health, "HP");
}

console.log("       DOTA 2: TINKER vs Dire Creep       ");


console.log("Герой:", player.name);
console.log("Монстр:", creep.name);
console.log("Инвентар:", inventory);

let round = 1;

while (player.health > 0 && creep.health > 0) {
    console.log("\n=== Раунд", round, "===");

    attack();

    if (creep.health > 0) {
        creepAttack();
    }

    showStatus();
    round++;
}

if (player.health > 0) {
    console.log("\nVICTORY!");
} else {
    console.log("\nDEFEATED!");
}
