import { Pokemon } from "../class/pokemonClass.js";
import { list } from '../index.js';
import { toggleEditMode, clearErrors } from "./edit-mode.js";
import { loadPokemonFromPHP, sendPokemontoPHP, deleteFromDatabase, getAllRows } from "./ajax.js";
import { setMode } from "./navigation.js";

//Creates an empty field with edit mode on, to add a new Pokemon to the list
export function insertPokemon() {
    let form = document.getElementById("pokemon");
    let editModeCheckbox = document.getElementById("edit-mode");
    
    //Clears all input fields
    for (let i = 0; i < form.children.length; i++) {
        let fieldset = form.children[i]; 
        for (let j = 0; j < fieldset.children.length; j++) {
            //Clear text all data from the field
            if (fieldset.children[j] instanceof HTMLInputElement || fieldset.children[j] instanceof HTMLSelectElement) {
                fieldset.children[j].value = "";
            }
        }
        //Replaces Pokemon image with an upload button
    }

    //Turns on edit mode
    editModeCheckbox.checked = true;
    editModeCheckbox.disabled = true;
    toggleEditMode();
    setMode("insert");


    let image = document.getElementById("image");
    image.src = "";
    list.isNew = true;
}

//Saves the Pokemon input into an object
export function savePokemon() {
    //Get all values from input fields
    let name = document.getElementById("name");
    let image = document.getElementById("upload-file");
    let dualType = document.getElementById("dual-type");
    let type1 = document.getElementById("type1");
    let type2 = document.getElementById("type2");
    let level = document.getElementById("lv");
    let ability = document.getElementById("ability");
    let nature = document.getElementById("nature");
    let attack1 = document.getElementById("attack1");
    let attack2 = document.getElementById("attack2");
    let attack3 = document.getElementById("attack3");
    let attack4 = document.getElementById("attack4");
    let savedImage = document.getElementById("image");
    let hp = document.getElementById("hp");
    let atk = document.getElementById("atk");
    let def = document.getElementById("def");
    let spAtk = document.getElementById("sp-atk");
    let spDef = document.getElementById("sp-def");
    let spd = document.getElementById("spd");

    //Determines whether to update a database entry or create a new one
    let id;
    if(list.isNew) {
        //If new, list length increments and new pokemon goes to last index
        id = list.length;
        list.length++;
    } else {
        id = list.index;
    }

    //If an image has been uploaded, it sets that as the image file
    let uploadedImage;
    if(image.files.length > 0) {
        uploadedImage = image.files;
    } else {
        uploadedImage = [];
    }

    //Save values to a new Pokemon object
    let newPokemon = new Pokemon(
        id,
        name.value, 
        dualType.checked, 
        level.value,
        ability.value, 
        nature.value, 
            {
                hp: hp.value, 
                attack: atk.value, 
                defense: def.value, 
                specialAttack: spAtk.value, 
                specialDefense: spDef.value, 
                speed: spd.value
            }, 
        [attack1.value, attack2.value, attack3.value, attack4.value],
        savedImage.src, 
        type1.value,
        type2.value
    );  
    sendPokemontoPHP(newPokemon, uploadedImage);
}

export function deletePokemon() {
    let modeView = document.getElementById("current-position");
    let name = document.getElementById("name").value;
    if(list.length == 1) {
        alert("You must have at least 1 pokemon!")
    } else if(modeView.innerHTML == "New Pokemon") {    
        if(confirm("Delete without saving?")) {
            //Doesn't save new Pokemon and resets to view mode
            let editModeCheckbox = document.getElementById("edit-mode");
            editModeCheckbox.checked = false;
            toggleEditMode();
            loadPokemonFromPHP(0);
            clearErrors();
        }

    } else if(confirm(`Are you sure you want to delete ${name}?\nYou won't be able to get it back.`)) {
        let img = document.getElementById("image");
        //Get Pokemon ID to delete from the database
        deleteFromDatabase(list.index, name, img.src);
        clearErrors();
    } 
}