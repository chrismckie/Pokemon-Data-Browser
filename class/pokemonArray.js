import { Pokemon } from "./pokemonClass.js";

//Five Instances of the class
let pikachu = new Pokemon(
    0,
    'Pikachu', 
    false, 
    25, 
    "Lightning Rod", 
    "Adamant", 
    { hp: 35, attack: 55, defense: 40, specialAttack: 50, specialDefense: 50, speed: 90 }, 
    ["Thunderbolt", "Double Team", "Body Slam", "Iron Tail"], 
    "./images/025.png", 
    "electric");

let charmander = new Pokemon(
    1,
    'Charmander', 
    false, 
    10, 
    "Blaze", 
    "Timid", 
    { hp: 39, attack: 52, defense: 43, specialAttack: 60, specialDefense: 50, speed: 65 }, 
    ["Weather Ball", "Fire Blast", "Overheat", "Sleep Talk"], 
    "./images/004.png", 
    "fire");

let suicune = new Pokemon(
    2,
    'Suicune', 
    false, 
    60, 
    "Pressure", 
    "Bold", 
    { hp: 100, attack: 75, defense: 115, specialAttack: 90, specialDefense: 115, speed: 85 }, 
    ["Calm Mind", "Scald", "Rest", "Sleep Talk"], 
    "./images/245.png", 
    "water");

let latios = new Pokemon(
    3,
    'Latios', 
    true, 
    40, 
    "Levitate", 
    "Timid", 
    { hp: 80, attack: 90, defense: 80, specialAttack: 130, specialDefense: 110, speed: 110 }, 
    ["Draco Meteor", "Luster Purge", "Surf", "Flip Turn"], 
    "./images/381.png", 
    "dragon",
    "psychic");

let lucario = new Pokemon(
    4,
    'Lucario', 
    true, 
    35, 
    "Inner Focus", 
    "Jolly", 
    { hp: 70, attack: 110, defense: 70, specialAttack: 115, specialDefense: 70, speed: 90 }, 
    ["Swords Dance", "Close Combat", "Meteor Mash", "Extreme Speed"], 
    "./images/448.png", 
    "fighting",
    "steel");

const pokemon = new Array;

pokemon.push(pikachu);
pokemon.push(charmander);
pokemon.push(suicune);
pokemon.push(latios);
pokemon.push(lucario);

console.log(pokemon);

let pokemonJSON = JSON.stringify(pokemon);
console.log(`Pokemon JSON: ${pokemonJSON}`);