<?php
    include("./mysql/input-validation.php");
    include("./mysql/database.php");
    include("./mysql/queries.php");

    //Receive the index from a GET request
    if(isset($_GET['index'])) {
        $index = $_GET['index'];
        $listLength = getListLength($connection);

        //Select pokemon by index using SQL query
        $pokemon = getPokemonfromSQL($connection, $index);
        $pokemon = unflattenList($pokemon);

        //Save pokemon and listLength to an array
        $textResponse = Array("pokemon" => $pokemon, "listLength" => $listLength);

        //Convert textResponse to JSON string to be sent back to JavaScript
        $pokeJSON = json_encode($textResponse);
        echo $pokeJSON;

    //Receive new Pokemon data from POST request. To save in database
    } elseif(isset($_POST['newPokemon'])) {
        //Decodes the newPokemon string into an object
        $newPokemon = json_decode($_POST['newPokemon'], true);

        //POST request must filter/sanitize/validate data as needed
        //Return an error if needed
        $errorList = Array(
            "nameError"=>"",        //Returns error if name is empty after being filtered
            "typeError"=>"",        //Returns error if pokemon doesn't have at least 1 type selected
            "levelError"=>"",       //Returns error if level is not a number between 1 - 100 (inclusive)
            "abilityError"=>"",     //Returns error if ability is empty after being filtered
            "natureError"=>"",      //Returns error if nature is empty
            "attackListError"=>"",  //Returns error if size sizeof($attacks) < 1 OR if any attacks are empty after being filtered
            //"imgError"=>"",         //Returns error if no image OR if value is empty
            "hpError"=>"",              //Returns error if hp value < 1
            "attackError"=>"",          //Returns error if attack value < 1
            "defenseError"=>"",         //Returns error if defense value < 1
            "specialAttackError"=>"",   //Returns error if specialAttack value < 1
            "specialDefenseError"=>"",  //Returns error if specialDefense value < 1
            "speedError"=>"",           //Returns error if speed value < 1
            "hasErrors"=>false          //Returns true if any errors exist
        );

        //Input validation
        validateName($newPokemon['name'], $errorList['nameError']);
        validateType($newPokemon['type1'], $newPokemon['type2'], $newPokemon['dualType'], $errorList['typeError']);
        validateLevel($newPokemon['lv'], $errorList['levelError']);
        validateAbility($newPokemon['ability'], $errorList['abilityError']);
        validateNature($newPokemon['nature'], $errorList['natureError']);
        validateAttacks($newPokemon['attacks'], $errorList['attackListError']);
        validateStat($newPokemon['stats']['hp'], $errorList['hpError']);
        validateStat($newPokemon['stats']['attack'], $errorList['attackError']);
        validateStat($newPokemon['stats']['defense'], $errorList['defenseError']);
        validateStat($newPokemon['stats']['specialAttack'], $errorList['specialAttackError']);
        validateStat($newPokemon['stats']['specialDefense'], $errorList['specialDefenseError']);
        validateStat($newPokemon['stats']['speed'], $errorList['speedError']);

        //If errors are found, return the errors back to JavaScript file
        foreach($errorList as $key=>$value) {
            if(!empty($value)) {
                $errorList["hasErrors"] = true;
                break;
            }
        }
        $id = $newPokemon['id'];

        //Convert $pokeList to an array that will be inserted in MySQL
        if(!$errorList["hasErrors"]) {
            //Save the image to images folder, save the path to value $newPokemon['img'];
            //Determines if an image has been uploaded
            if(isset($_FILES['image'])) {
                $image = $_FILES['image'];
                $fileName = basename($image['name']);
                $destination = './images/' . $fileName;
                //Checks if filename already exists
                if(file_exists($destination)) {
                    $destination = './images/1' . $fileName;
                }

                //Save new file to image directory
                if(is_uploaded_file($image['tmp_name'])) {
                    if(move_uploaded_file($image['tmp_name'], $destination)) {
                        //Delete the old image if there is one
                        $oldImage = './images/' . basename($newPokemon['img']);
                        //Save new image file to $newPokemon
                        $newPokemon['img'] = $destination;
                        if((!empty($oldImage)) && (file_exists($oldImage))) {
                            unlink($oldImage);
                        }
                    }
                }
            }
            //Saves $newPokemon to $pokeList
            $pokeList[$id] = $newPokemon;

            $sqlList = flattenList($pokeList[$id]);
            //Run query to check if $id exists in database
            if(existsInDB($connection, $id)) {
                updateValues($connection, $sqlList);
            } else {
                insertIntoSQL($connection, $sqlList);
            }
        }

        //Creates an output object to store  $newPokemon and $errorList
        $textResponse = Array("id" => $id, "errorList" => $errorList);
        $pokeJSON = json_encode($textResponse);
        echo $pokeJSON;

    //Receives a POST request to delete a pokemon from the database
    } elseif(isset($_POST['pokemonToDelete'])) {
        $pokemonToDelete = json_decode($_POST['pokemonToDelete'], true);
        $id = $pokemonToDelete['id'];
        $name = $pokemonToDelete['name'];
        $image = './images/' . basename($pokemonToDelete['img']);
        //Delete saved image of pokemon
        if((!empty($image)) && (file_exists($image))) {
            unlink($image);
        }

        deleteFromSQL($connection, $id);
        echo $name . " has been deleted";

    //Recieves a GET request to load pokemon in alphabetical order
    } elseif(isset($_GET['pokemonToLoad'])) {
        $pokemonToLoad = json_decode($_GET['pokemonToLoad'], true);
        $name = $pokemonToLoad['name'];
        $order = $pokemonToLoad['order'];

        //Determine which query to use
        switch ($order) {
            case "first":
                $pokemon = findFirstInABC($connection);
                break;

            case "previous":
                $pokemon = findPrevinABC($connection, $name);
                break;

            case "next":
                $pokemon = findNextInABC($connection, $name);
                break;

            case "last":
                $pokemon = findLastInABC($connection);
                break;

            default:
                $pokemon = null;
        }

        $listLength = getListLength($connection);
        $pokemon = unflattenList($pokemon);

        //Save pokemon and listLength to an array
        $textResponse = Array("pokemon" => $pokemon, "listLength" => $listLength);

        //Convert textResponse to JSON string to be sent back to JavaScript
        $pokeJSON = json_encode($textResponse);
        echo $pokeJSON;
    
    //Receives a GET request to return all database rows, ordered either by name or id
    } elseif(isset($_GET['loadRows'])) {
        $order = $_GET['loadRows'];
        //echo '$_GET[loadRows] = ' . $order;
        $rows = getAllRows($connection, $order);
        $pokemon = json_encode($rows);
        echo $pokemon;
    } else {
        //If no request, use index 0 from JSON file
        //Open JSON file and convert to a PHP array
        $jsonFile = fopen("./pokemon.json", "r");
        $json = fread($jsonFile, filesize("./pokemon.json"));
        fclose($jsonFile); 
        $pokeList = json_decode($json, true);

        //Save length of Pokemon list
        $listLength = sizeof($pokeList);
        $index = 0;
        echo "Request failed<br><br>";
        print_r($pokeList);
        echo "<br>Length of list: " . $listLength . "<br>";
    }

?>