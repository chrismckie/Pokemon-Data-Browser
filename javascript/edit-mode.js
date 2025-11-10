import { setMode } from "./navigation.js"

//Toggles the edit mode for the form
export function toggleEditMode() {
    let editModeCheckbox = document.getElementById("edit-mode");
    //Disable if unchecked, enable if checked
    editMode(editModeCheckbox.checked);
    toggleSave();
}

//Edit mode disables the edit toggle, insert button, and navigation buttons
export function editMode(enabled) {
    let insertButton = document.getElementById("insert-button");
    let navButtons = document.getElementById("nav-buttons");
    let image = document.getElementById("image");
    let uploadImg = document.getElementById('upload-img')

    let form = document.getElementById("pokemon");
    for (let i = 0; i < form.children.length; i++) {
        let fieldset = form.children[i]; 
        for (let j = 0; j < fieldset.children.length; j++) {
            //Disables or enables the input fields
            if (fieldset.children[j] instanceof HTMLInputElement || fieldset.children[j] instanceof HTMLSelectElement) {
                fieldset.children[j].disabled = !enabled;
            }
        }
    }
    for (let i = 0; i < form.children.length; i++) {
        let fieldset = form.children[i];
        //Disagles or enables the navigation buttons 
        for (let j = 0; j < fieldset.children.length; j++) {
            if (fieldset.children[j] instanceof HTMLInputElement || fieldset.children[j] instanceof HTMLSelectElement) {
                fieldset.children[j].disabled = !enabled;
            }
        }
    }

    //Toggles value of navigation, insert, edit, and save buttons
    insertButton.disabled = enabled;
    for(let i = 0; i < navButtons.children.length; i++) {
        if(navButtons.children[i].tagName === 'BUTTON') {
            navButtons.children[i].disabled = enabled;
        }
    }

    //Toggles between Index View and Edit Mode Navigation
    if(enabled) {
        setMode("edit");
    } else {
        setMode("view");
    }

    //Removes image and replaces it with a file input that accepts images
    uploadImg.hidden = !enabled;
}

//Toggles to enable/disable save button
export function toggleSave() {
    let save = document.getElementById("save-button");
    if(save.disabled) {
        save.disabled = false;
    } else {
        save.disabled = true;
    }
}

//Disables Type 2 Option when Dual Type is unchecked. Enables it if checked
export function toggleDualType() {
    let dualType = document.getElementById("dual-type");
    let label = document.getElementById("typelabel");
    if(dualType.checked) {
        type2.hidden = false;
        label.textContent = "Types:";
    } else {
        type2.hidden = true;
        label.textContent = "Type:";
    }
}

//Clears any error messages
export function clearErrors() {
    let errors = document.getElementsByClassName("error");
    for(let i = 0; i < errors.length; i++) {
        errors[i].innerHTML = "";
    }
}