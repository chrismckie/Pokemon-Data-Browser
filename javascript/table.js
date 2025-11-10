import { getAllRows } from "./ajax.js";
import { list } from "../index.js";

export function loadRowsToTable(rows) {
    let tbody = document.getElementById("tbody");
    tbody.innerHTML = "";
    let trHead = document.createElement('tr');
    trHead.innerHTML = `<th>Index</th>
                    <th>Pokemon</th>
                    <th>Type 1</th>
                    <th>Type 2</th>
                    <th>Level</th>
                    <th>Ability</th>
                    <th>Nature</th>
                    <th>Attack 1</th>
                    <th>Attack 2</th>
                    <th>Attack 3</th>
                    <th>Attack 4</th>
                    <th>HP</th>
                    <th>Attack</th>
                    <th>Defense</th>
                    <th>Sp. Attack</th>
                    <th>Sp. Defense</th>
                    <th>Speed</th>`;
    tbody.appendChild(trHead);
    console.log(rows);

    //Create table row for each database row
    for(let row of rows) {
        let tr = document.createElement('tr');

        let tdIndex = document.createElement('td');
        tdIndex.textContent = Number(row.id) + 1; 
        tr.appendChild(tdIndex);

        let tdName = document.createElement('td');
        tdName.textContent = row.name; 
        tr.appendChild(tdName);

        let tdType1 = document.createElement('td');
        tdType1.textContent = row.type1; 
        tr.appendChild(tdType1);

        let tdType2 = document.createElement('td');
        tdType2.textContent = row.type2;
        tr.appendChild(tdType2);

        let tdLv = document.createElement('td');
        tdLv.textContent = row.lv;
        tr.appendChild(tdLv);

        let tdAbility = document.createElement('td');
        tdAbility.textContent = row.ability;
        tr.appendChild(tdAbility);

        let tdNature = document.createElement('td');
        tdNature.textContent = row.nature;
        tr.appendChild(tdNature);

        let tdAttack1 = document.createElement('td');
        tdAttack1.textContent = row.attack1;
        tr.appendChild(tdAttack1);

        let tdAttack2 = document.createElement('td');
        tdAttack2.textContent = row.attack2;
        tr.appendChild(tdAttack2);

        let tdAttack3 = document.createElement('td');
        tdAttack3.textContent = row.attack3;
        tr.appendChild(tdAttack3);

        let tdAttack4 = document.createElement('td');
        tdAttack4.textContent = row.attack4;
        tr.appendChild(tdAttack4);

        let tdHP = document.createElement('td');
        tdHP.textContent = row.hp;
        tr.appendChild(tdHP);

        let tdAttack = document.createElement('td');
        tdAttack.textContent = row.attack;
        tr.appendChild(tdAttack);

        let tdDefense = document.createElement('td');
        tdDefense.textContent = row.defense;
        tr.appendChild(tdDefense);

        let tdSpAttack = document.createElement('td');
        tdSpAttack.textContent = row.specialAttack;
        tr.appendChild(tdSpAttack);

        let tdSpDefense = document.createElement('td');
        tdSpDefense.textContent = row.specialDefense;
        tr.appendChild(tdSpDefense);

        let tdSpeed = document.createElement('td');
        tdSpeed.textContent = row.speed;
        tr.appendChild(tdSpeed);

        tbody.appendChild(tr);

        //If current row matches current index, 
        if(list.index == Number(row.id)) {
            tr.style.fontWeight = "bold";
        }
    }
}

export function setToID() {
    list.order = "id"
    getAllRows(list.order);
}

export function setToName() {
    list.order = "name";
    getAllRows(list.order);
}