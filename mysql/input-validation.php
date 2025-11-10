<?php 
    //Function to evaluate different inputs
    function filterInput($data) {
        $data = trim($data);            //Removes extra whitespace
        $data = stripslashes($data);    //Removes backslashes
        $data = htmlspecialchars($data);//Converts reserved HTML characters to HTML string entities
        return $data;      
    }

    //Validates the name input of a new Pokemon
    function validateName(&$name, &$error) {
        if(empty($name)) {
            $error = " * Name is required";
        } else {
            $nameTest = filterInput($name);
            //Must include at least 1 letter
            //Can include char, digits, whitespace, ., -, ♂, and ♀
            if(!preg_match("/^(?=.*[a-zA-Z])[a-zA-Z0-9 .♂♀-]*$/", $nameTest)) {  
                $error = " * Invalid name";
            } else {
                //name is valid, save to Pokemon object
                $name = $nameTest;
            }
        }
    }

    //Validates that the Pokemon has at least 1 type
    function validateType(&$type1, &$type2, &$dualType, &$error) {
        //Type validation
        if(empty($type1)) {
            if(empty($type2)) {
                //Both types are empty
                $error = " * At least 1 type is required";
            }
            //type1 is empty, but type2 is not
            $type1 = $type2;
            $type2 = null;
        }
        //Pokemon has at least 1 type

        //Check that dualType isn't incorrectly checked
        if($dualType && empty($type2)) {
            $dualType = false;
        }
    }

    //Validates that the Pokemon has a level between 1 and 100
    function validateLevel(&$lv, &$error) {
        if(empty($lv)) {
            $error = " * Level is required";
        } else {
            $lvTest = filterInput($lv);
            //Must be a number >= 1 AND <= 100
            if(!preg_match('/^\d+$/', $lv)) {
                $error = " * Invalid level. Must be a number";
            } elseif($lvTest >= 1 && $lvTest <= 100) {
                //Level is valid, save to Pokemon object
                $lv = $lvTest;
            } else {
                $error = " * Level must be between 1 and 100";
            }
        }
    }

    //Validates that the Pokemon has an ability
    function validateAbility(&$ability, &$error) {
        if(empty($ability)) {
            $error = " * Ability is required";
        } else {
            $abilityTest = filterInput($ability);
            //Must include at least 1 letter
            //Can include char, digits, whitespace, ., and -
            if(!preg_match("/^(?=.*[a-zA-Z])[a-zA-Z0-9 .-]*$/", $abilityTest)) {  
                $error = " * Invalid ability";
            } else {
                //name is valid, save to Pokemon object
                $ability = $abilityTest;
            }
        }
    }

    //Validates that the Pokemon has a nature
    function validateNature(&$nature, &$error) {
        if(empty($nature)) {
            $error = " * Nature is required";
        } 
    }

    //Validates that the Pokemon's attack is valid
    function attackIsValid(&$attack) {
        $attack = filterInput($attack);
        if(!preg_match("/^(?=.*[a-zA-Z])[a-zA-Z0-9 .-]*$/", $attack)) {  
            return false;
        } else {
            //name is valid
            return true;
        }
    }

    //Validates that the Pokemon has at least 1 non-empty attack, and that all non-empty attacks are valid
    function validateAttacks(&$attacks, &$error) {
        $attackNum = 0;
        for($i = 0; $i < 4; $i++) {
            if(empty($attacks[$attackNum])) {
                //If attack field is empty, shift the other attaks forward, create a blank attack at the end of the array
                array_splice($attacks, $attackNum, 1);
                $attacks[3] = "";
            } else {
                if(!attackIsValid($attacks[$attackNum])) {
                    $error = " * Attack names are invalid";
                }
                $attackNum++;
            }
        }
        if($attackNum == 0) {
            $error = " * Must have at least 1 attack";
        }
    }

    //Validates a given stat value of a Pokemon
    function validateStat(&$stat, &$error) {
        if(empty($stat)) {
            $error = " * Stat values are required";
        } else {
            $stat = filterInput($stat);
        }
        if(!preg_match('/^\d+$/', $stat)) {
            $error = " * Invalid stat value";
        } 
    }
    
    //Flattens an array that contains objects/arrays within it (For SQL Insertion)
    function flattenList($array) {
        $newArray = Array(
            "id" => $array['id'],
            "name" => $array['name'],
            "dualType" => $array['dualType'],
            "type1" => $array['type1'],
            "type2" => $array['type2'],
            "lv" => $array['lv'],
            "ability" => $array['ability'],
            "nature" => $array['nature'],
            "attack1" => $array['attacks'][0],
            "attack2" => $array['attacks'][1],
            "attack3" => $array['attacks'][2],
            "attack4" => $array['attacks'][3],
            "img" => $array['img'],
            "hp" => $array['stats']["hp"],
            "attack" => $array['stats']["attack"],
            "defense" => $array['stats']["defense"],
            "specialAttack" => $array['stats']["specialAttack"],
            "specialDefense" => $array['stats']["specialDefense"],
            "speed" => $array['stats']["speed"]
        );
        return $newArray;
    }

    //Unflattens arrays pulled from MySQL (For sending to HTML)
    function unflattenList($array) {
        $newArray = Array(
            "id" => $array['id'],
            "name" => $array['name'],
            "dualType" => $array['dualType'],
            "type1" => $array['type1'],
            "type2" => $array['type2'],
            "lv" => $array['lv'],
            "ability" => $array['ability'],
            "nature" => $array['nature'],
            "attacks" => Array($array["attack1"], $array["attack2"], $array["attack3"], $array["attack4"]),
            "img" => $array['img'],
            "stats" => Array("hp"=>$array["hp"], "attack"=>$array["attack"], "defense"=>$array["defense"], "specialAttack"=>$array["specialAttack"], "specialDefense"=>$array["specialDefense"], "speed"=>$array["speed"]),
        );
        return $newArray;
    }
?>