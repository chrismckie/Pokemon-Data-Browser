import { loadPokemonFromPHP, getAllRows } from "./javascript/ajax.js";
import { firstPokemon, prevPokemon, nextPokemon, lastPokemon } from "./javascript/navigation.js";
import { toggleDualType, toggleEditMode } from "./javascript/edit-mode.js";
import { insertPokemon, savePokemon, deletePokemon } from "./javascript/update-elements.js";
import { setToID, setToName } from "./javascript/table.js";

//Saves information about the list of Pokemon
export const list = {
    index: 0,       //Tracks id/index of current pokemon
    length: 0,      //Tracks current length of pokemon list
    isNew: false,   //Tracks whether current pokemon has been saved into the database
    mode: "view",   //view, edit, or insert
    order: "id"     //id or name
};

//When the page loads, load the first Pokemon using AJAX
loadPokemonFromPHP(0);
getAllRows(list.order);

//Imported functions attached to the window object
window.firstPokemon = firstPokemon;
window.prevPokemon = prevPokemon;
window.nextPokemon = nextPokemon;
window.lastPokemon = lastPokemon;
window.insertPokemon = insertPokemon;
window.savePokemon = savePokemon;
window.deletePokemon = deletePokemon
window.toggleEditMode = toggleEditMode;
window.toggleDualType = toggleDualType;
window.setToID = setToID;
window.setToName = setToName;
