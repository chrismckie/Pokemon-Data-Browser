import { list } from '../index.js';
import { loadPokemonFromPHP, loadPokemonFromPHPByABC } from "./ajax.js";
import { clearErrors } from './edit-mode.js';

//Loads the first pokemon in the list
export function firstPokemon() {
    let orderBy = document.querySelector('input[name="order-by"]:checked')
    if(orderBy.value == "index") {
        //If order by index is selected
        list.index = 0;
        loadPokemonFromPHP(list.index);
    } else if(orderBy.value == "abc"){
        //If order by alphabetical is selected
        let name = document.getElementById("name").value;
        loadPokemonFromPHPByABC(name, "first");
    } else {
        alert("Error loading Pokemon");
    }
    clearErrors();
}

//Previous button moves to the previous Pokemon in the list
export function prevPokemon() {
    let orderBy = document.querySelector('input[name="order-by"]:checked')
    if(orderBy.value == "index") {
        //If order by index is selected
        let index = Number(list.index);
        let length = Number(list.length);
        index = (index - 1 + length) % length;
        loadPokemonFromPHP(index);
    } else if(orderBy.value == "abc"){
        //If order by alphabetical is selected
        let name = document.getElementById("name").value;
        loadPokemonFromPHPByABC(name, "previous");
    } else {
        alert("Error loading Pokemon");
    }
    clearErrors();
}

//Next button moves to next pokemon in the list
export function nextPokemon() {
    let orderBy = document.querySelector('input[name="order-by"]:checked')
    if(orderBy.value == "index") {
        //If order by index is selected
        let index = Number(list.index);
        let length = Number(list.length);
        index = (index + 1) % length;
        loadPokemonFromPHP(index);
    } else if(orderBy.value == "abc"){
        //If order by alphabetical is selected
        let name = document.getElementById("name").value;
        loadPokemonFromPHPByABC(name, "next");
    } else {
        alert("Error loading Pokemon");
    }
    clearErrors();
}

//Loads the last pokemon in the list
export function lastPokemon() {
    let orderBy = document.querySelector('input[name="order-by"]:checked')
    if(orderBy.value == "index") {
        //If order by index is selected
        list.index = list.length - 1;
        loadPokemonFromPHP(list.index);
    } else if(orderBy.value == "abc"){
        //If order by alphabetical is selected
        let name = document.getElementById("name").value;
        loadPokemonFromPHPByABC(name, "last");
    } else {
        alert("Error loading Pokemon");
    }
    clearErrors();
}

//Sets the page mode (view, edit, and insert)
export function setMode(mode) {
    let modeView = document.getElementById("current-position");

    switch (mode) {
        case "view":
            modeView.innerHTML = "Pokemon " + (Number(list.index) + 1) + " of " + list.length;
            break;
        
        case "edit":
            modeView.innerHTML = "Edit Pokemon";
            break;

        case "insert": 
            modeView.innerHTML = "New Pokemon";
            break;

        default:
            modeView.innerHTML = "Error: Reload the page";
        
    }
}