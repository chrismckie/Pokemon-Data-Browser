<?php
    include("./database.php");

    //Returns the length of the list of pokemon
    function getListLength($connection) {
        $sql = "SELECT COUNT(id) AS size FROM `pokemon`";
        $result = mysqli_query($connection, $sql);
    
        if($result) {
            $row = mysqli_fetch_assoc($result);
            return $row['size'];
        }
        //Errors or no results
        return null;
    }

    //Returns pokemon from an SQL query by its ID
    function getPokemonfromSQL($connection, $id) {
        $sql = "SELECT *
                FROM pokemon
                WHERE id = $id";

        $result = mysqli_query($connection, $sql);
        if($result) {
            $row = mysqli_fetch_assoc($result);
            return $row;
        }
    }
            
    //Inserts a pokemon into the database
    function insertIntoSQL($connection, $list) {
        $id = $list['id'];
        $name = $list['name'];
        $dualType = isset($list['dualType']) ? (boolval($list['dualType']) ? 1 : 0) : 0;
        $type1 = $list['type1'];
        $type2 = $list['type2'];
        $lv = $list['lv'];
        $ability = $list['ability'];
        $nature = $list['nature'];
        $attack1 = $list['attack1'];
        $attack2 = $list['attack2'];
        $attack3 = $list['attack3'];
        $attack4 = $list['attack4'];
        $img = $list['img'];
        $hp = $list['hp'];
        $attack = $list['attack'];
        $defense = $list['defense'];
        $specialAttack = $list['specialAttack'];
        $specialDefense = $list['specialDefense'];
        $speed = $list['speed'];

        $sql = "INSERT INTO pokemon (`id`, `name`, `dualType`, `type1`, `type2`, `lv`, `ability`, `nature`, `attack1`, `attack2`, `attack3`, `attack4`, `img`, `hp`, `attack`, `defense`, `specialAttack`, `specialDefense`, `speed`)
                VALUES ($id, '$name', $dualType, '$type1', '$type2', $lv, '$ability', '$nature', '$attack1', '$attack2', '$attack3', '$attack4', '$img', $hp, $attack, $defense, $specialAttack, $specialDefense, $speed)";

        try {
            mysqli_query($connection, $sql);
        } catch(Exception $e) {
            echo $e->getMessage();
        }
    }

    //Returns whether or not a pokemon exists in the database using its ID
    function existsInDB($connection, $id) {
        
        $sql = "SELECT *
                FROM pokemon
                WHERE id = $id";

        $result = mysqli_query($connection, $sql);
        if(mysqli_num_rows($result) > 0) {
            return true;
        } else {
            return false;
        }
    }

    //Updates the values of a row in the database, based on ID
    function updateValues($connection, $list) {
        $id = $list['id'];
        $name = $list['name'];
        $dualType = isset($list['dualType']) ? (boolval($list['dualType']) ? 1 : 0) : 0;
        $type1 = $list['type1'];
        $type2 = $list['type2'];
        $lv = $list['lv'];
        $ability = $list['ability'];
        $nature = $list['nature'];
        $attack1 = $list['attack1'];
        $attack2 = $list['attack2'];
        $attack3 = $list['attack3'];
        $attack4 = $list['attack4'];
        $img = $list['img'];
        $hp = $list['hp'];
        $attack = $list['attack'];
        $defense = $list['defense'];
        $specialAttack = $list['specialAttack'];
        $specialDefense = $list['specialDefense'];
        $speed = $list['speed'];

        //UPDATE SQL query
        $sql = "UPDATE pokemon
                SET 
                    `name` = '$name',
                    `dualType` = $dualType,
                    `type1` = '$type1',
                    `type2` = '$type2',
                    `lv` = $lv,
                    `ability` = '$ability',
                    `nature` = '$nature',
                    `attack1` = '$attack1',
                    `attack2` = '$attack2',
                    `attack3` = '$attack3',
                    `attack4` = '$attack4',
                    `img` = '$img',
                    `hp` = $hp,
                    `attack` = $attack,
                    `defense` = $defense,
                    `specialAttack` = $specialAttack,
                    `specialDefense` = $specialDefense,
                    `speed` = $speed
                WHERE `id` = $id";
        try {
            mysqli_query($connection, $sql);
        } catch(Exception $e) {
            echo $e->getMessage();
        }
    }

    function deleteFromSQL($connection, $id) {
        //Delete function to delete a pokemon from the database(using id)
        $sql = "DELETE from pokemon
                WHERE id = $id";
        try {
            mysqli_query($connection, $sql);
            //Updates pokemon IDs by shifting up all rows AFTER $id up (Preserving the zero-based index of the ID's)
            $sql = "UPDATE pokemon 
            SET id = id - 1
            WHERE id > $id";
            try {
                mysqli_query($connection, $sql);
            } catch(Exception $e) {
                echo $e->getMessage();
            }
        } catch(Exception $e) {
            echo $e->getMessage();
        }
    }
    
    //SQL query to find the next row in alphabetical order (by name)
    function findNextinABC($connection, $name) {
        //Select the next pokemon in alphabetical order
        $sql = "SELECT * FROM `pokemon` WHERE `name` > '$name' ORDER BY name LIMIT 1";
        $result = mysqli_query($connection, $sql);
    
        if($result && mysqli_num_rows($result) > 0) {
            $row = mysqli_fetch_assoc($result);
            return $row;
        } else {
            //If no result, then this is the last pokemon in the list
            //Restart the list from the top (return first in alphabetical order)
            $row = findFirstInABC($connection);
            return $row;
        }
    }

    function findPrevinABC($connection, $name) {
        //Select the previos pokemon in alphabetical order
        $sql = "SELECT * FROM `pokemon` WHERE `name` < '$name' ORDER BY name DESC LIMIT 1";
        $result = mysqli_query($connection, $sql);
    
        if($result && mysqli_num_rows($result) > 0) {
            $row = mysqli_fetch_assoc($result);
            return $row;
        } else {
            //If no result, then this is the first pokemon in the list
            //Restart the list from the bottom (return last in alphabetical order)
            $row = findLastInABC($connection);
            return $row;
        }
    }   
    
    function findFirstInABC($connection) {
        $sql = "SELECT * FROM `pokemon` ORDER by name LIMIT 1";
        $result = mysqli_query($connection, $sql);

        if($result) {
            $row = mysqli_fetch_assoc($result);
            return $row;
        } else {
            //Errors or no results
            return null;
        }
    }

    function findLastInABC($connection) {
        $sql = "SELECT * FROM `pokemon` ORDER by name DESC LIMIT 1";
        $result = mysqli_query($connection, $sql);
        if($result) {
            $row = mysqli_fetch_assoc($result);
            return $row;
        } else {
            //Errors or no results
            return null;
        }
    }

    function getAllRows($connection, $order) {
        $sql = "SELECT `id`, `name`, `type1`, `type2`, `lv`, `ability`, `nature`, `attack1`, `attack2`, `attack3`, `attack4`, `hp`, `attack`, `defense`, `specialAttack`, `specialDefense`, `speed`
        FROM `pokemon`
        ORDER BY `$order`";
        $result = mysqli_query($connection, $sql);
        $rows = Array();

        if($result) {
            while($row = mysqli_fetch_assoc($result)) {
               array_push($rows, $row);
            }
        } else {
            echo mysqli_error($connection);
        }
        return $rows;
    }
?>