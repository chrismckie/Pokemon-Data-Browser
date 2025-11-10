import { toggleDualType, editMode, toggleSave } from "./edit-mode.js";
import { loadRowsToTable } from "./table.js";
import { list } from "../index.js";


export function loadPokemonFromPHP(index) {
    const httpRequest = new XMLHttpRequest();

    //Specifies a GET request to pokemon.json file
    httpRequest.open('GET', './pokemon.php' + '/?index=' + encodeURIComponent(index));

    //Indicate that the GET request is a URL-encoded format
    httpRequest.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');

    //Callback function to run when the page loads
    httpRequest.onreadystatechange = ()=> {
        if(httpRequest.readyState === 4) {
            if(httpRequest.status === 200) {
                let response = JSON.parse(httpRequest.responseText);
                let pokemon = response.pokemon;
                list.index = index;
                list.length = response.listLength;
                loadPokemonToHTML(pokemon);
                getAllRows(list.order);

                //Resets page values
                list.isNew = false;
                let editModeCheckbox = document.getElementById("edit-mode");
                editModeCheckbox.disabled = false;
            }
        }
    };

    //Send request to the server
    httpRequest.send();
}

//Loads new pokemon data from JSON object into the HTML form
function loadPokemonToHTML(pokemon) {
    //Gets form objects
    let name = document.getElementById("name");
    let image = document.getElementById("image");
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
    let hp = document.getElementById("hp");
    let atk = document.getElementById("atk");
    let def = document.getElementById("def");
    let spAtk = document.getElementById("sp-atk");
    let spDef = document.getElementById("sp-def");
    let spd = document.getElementById("spd");

    //Update document object values to the JSON object values
    name.value = pokemon.name;
    image.src = pokemon.img;
    dualType.checked = pokemon.dualType;
    type1.value = pokemon.type1;
    type2.value = pokemon.type2;
    toggleDualType();
    level.value = pokemon.lv;
    ability.value = pokemon.ability;
    nature.value = pokemon.nature;
    attack1.value = pokemon.attacks[0];
    attack2.value = pokemon.attacks[1];
    attack3.value = pokemon.attacks[2];
    attack4.value = pokemon.attacks[3];
    hp.value = pokemon.stats.hp;
    atk.value = pokemon.stats.attack;
    def.value = pokemon.stats.defense;
    spAtk.value = pokemon.stats.specialAttack;
    spDef.value = pokemon.stats.specialDefense;
    spd.value = pokemon.stats.speed;

    //Update the mode to view
    editMode(false);
}

//Function to send a saved Pokemon to PHP
export function sendPokemontoPHP(newPokemon, uploadedImage) {
    //convert Pokemon to JSON
    let json = JSON.stringify(newPokemon);

    //Send a FormData object using a POST request
    const httpRequest = new XMLHttpRequest();
    httpRequest.open('POST', './pokemon.php');

    const formData = new FormData();
    formData.append('newPokemon', json);

    //If the user uploaded an image, it will be appended to formData
    if(uploadedImage.length > 0) {
        formData.append('image', uploadedImage[0]);
    }

    //Callback function to run when the page loads
    httpRequest.onreadystatechange = ()=> {
        if(httpRequest.readyState === 4) {
            if(httpRequest.status === 200) {
                let response = JSON.parse(httpRequest.responseText);
                let errorList = response.errorList;
                let id = response.id;
                loadErrors(errorList);

                //If no errors, load pokemon
                if(!errorList.hasErrors) {
                    loadPokemonFromPHP(id);

                    //Reset save and edit buttons
                    toggleSave();
                    let editModeCheckbox = document.getElementById("edit-mode");
                    editModeCheckbox.checked = false;
                }
            }
        }
    };

    //Send request to the server
    httpRequest.send(formData);
}

//Function to load any errors generated from invalid input fields
function loadErrors(errors) {
    //Select error tags by their ID
    let name = document.getElementById("name-error");
    let img = document.getElementById("img-error");
    let type = document.getElementById("type-error");
    let lv = document.getElementById("lv-error");
    let ability = document.getElementById("ability-error");
    let nature = document.getElementById("nature-error");
    let attack = document.getElementById("attacklist-error");
    let hp = document.getElementById("hp-error");
    let atk = document.getElementById("atk-error");
    let def = document.getElementById("def-error");
    let spAtk = document.getElementById("sp-atk-error");
    let spDef = document.getElementById("sp-def-error");
    let spd = document.getElementById("spd-error");

    //Insert error message into document
    name.textContent = errors.nameError;
    img.textContent = errors.imgError;
    type.textContent = errors.typeError;
    lv.textContent = errors.levelError;
    ability.textContent = errors.abilityError;
    nature.textContent = errors.natureError;
    attack.textContent = errors.attackListError;
    hp.textContent = errors.hpError;
    atk.textContent = errors.attackError;
    def.textContent = errors.defenseError;
    spAtk.textContent = errors.specialAttackError;
    spDef.textContent = errors.specialDefenseError;
    spd.textContent = errors.speedError;
}

//Function to delete a specified pokemon from the database
export function deleteFromDatabase(id, pokemon, img) {
    //Create object to store pokemon and id
    let pokemonToDelete = {id: id, name: pokemon, img: img};
    let pokemonToDeleteStr = JSON.stringify(pokemonToDelete);
    const httpRequest = new XMLHttpRequest();
    httpRequest.open('POST', './pokemon.php');

    //Indicate that the POST request is a URL-encoded format
    httpRequest.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');

    //Callback function to run when the pokemon is removed from the database
    httpRequest.onreadystatechange = ()=> {
        if(httpRequest.readyState === 4) {
            if(httpRequest.status === 200) {
                loadPokemonFromPHP(0);
                alert(httpRequest.responseText);
            }
        }
    };

    //Send request to the server
    httpRequest.send('pokemonToDelete=' + pokemonToDeleteStr);
}

//Function to load pokemon from PHP by alphabetical order
export function loadPokemonFromPHPByABC(name, order) {
    const pokemonToLoad = {name: name, order: order};
    let jsonABC = JSON.stringify(pokemonToLoad);

    const httpRequest = new XMLHttpRequest();

    //Specifies a GET request to pokemon.json file
    httpRequest.open('GET', './pokemon.php' + '/?pokemonToLoad=' + encodeURIComponent(jsonABC));

    //Indicate that the GET request is a URL-encoded format
    httpRequest.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');

    //Callback function to run when the page loads
    httpRequest.onreadystatechange = ()=> {
        if(httpRequest.readyState === 4) {
            if(httpRequest.status === 200) {
                let response = JSON.parse(httpRequest.responseText);
                let pokemon = response.pokemon;
                list.index = pokemon.id;
                list.length = response.listLength;
                loadPokemonToHTML(pokemon);
                getAllRows(list.order);

                //Resets page values
                list.isNew = false;
                let editModeCheckbox = document.getElementById("edit-mode");
                editModeCheckbox.disabled = false;
            }
        }
    };

    //Send request to the server
    httpRequest.send();

    getAllRows(list.order);
}

//Return all SQL rows for the data browser (for the table)
//order will be id or name
export function getAllRows(order) {
    const httpRequest = new XMLHttpRequest();

    //Specifies a GET request to pokemon.json file
    httpRequest.open('GET', './pokemon.php' + '/?loadRows=' + encodeURIComponent(order));

    //Indicate that the GET request is a URL-encoded format
    httpRequest.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');

    //Callback function to run when the page loads
    httpRequest.onreadystatechange = ()=> {
        if(httpRequest.readyState === 4) {
            if(httpRequest.status === 200) {
                let response = JSON.parse(httpRequest.responseText);
                loadRowsToTable(response);
            }
        }
    };

    //Send request to the server
    httpRequest.send();
}