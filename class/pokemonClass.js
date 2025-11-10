export class Pokemon {
    constructor(id, name, dualType, lv, ability, nature, stats, attacks, img, type1, type2 = null) {
        this.id = id;               //Unique ID for database
        this.name = name;           //Name of Pokemon - string
        this.dualType = dualType;   //Bool value - 2 types if true, 1 type if false
        this.type1 = type1;         //Type - can have 1 or 2 (Category of types to select from)
        this.type2 = type2;         //Optional second type (if dualType == true)
        this.lv = lv;               //Level - number
        this.ability = ability;     //Ability - String
        this.nature = nature;       //Category - Select 1 nature
        this.attacks = attacks;     //Array of size 4 - Strings
        this.img = img;             //Image file of pokemon
        this.stats = stats;         //Object of stats (All numbers)
        /*  stats = {
                hp: hpValue,
                attack: atkValue,
                defense: defValue,
                specialAttack: spAtkValue,
                specialDefense: spDefValue,
                speed: spdValue
            }
        */
    }
}