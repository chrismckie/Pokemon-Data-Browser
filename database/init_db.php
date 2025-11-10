<?php
//This script will create the database for the Data Browser project if it does not already exist

//Connect to database
$dbServer = "localhost";
$dbUser = "root";
$dbPassword = "";
$dbName = "dataBrowser";

//File paths to sql files
$createDB = "../database/create_database.sql";
$insertData = "../database/insert_data.sql";

//Array will store response information
$response = Array('status' => "", 'message' => "");

try {
    //Connect to MySQL
    $connection = mysqli_connect($dbServer, $dbUser, $dbPassword);

    if (!$connection) {
        $response['status'] = "error";
        $response['message'] = "Database connection failed: " . mysqli_connect_error();
    }

    //Checks if the database exists
    $query = "SELECT SCHEMA_NAME 
              FROM INFORMATION_SCHEMA.SCHEMATA 
              WHERE SCHEMA_NAME = ?";
    $stmt = mysqli_prepare($connection, $query);
    mysqli_stmt_bind_param($stmt, "s", $dbName);
    mysqli_stmt_execute($stmt);
    mysqli_stmt_store_result($stmt);

    if($response['status'] != "error") {
        //Check if the database exists
        if (mysqli_stmt_num_rows($stmt) > 0) {
            $response['status'] = "success";
            $response['message'] = "Database already exists.";
        } else {
            //Database does not exist. Create and populate with data
            runSQL($connection, $createDB);
            if($response['status'] != "error") {
                runSQL($connection, $insertData);
                if($response['status'] != "error") {
                    $response['status'] = "success";
                    $response['message'] = "Database created and populated. Refresh the page.";
                }
            }
        } 
    }
    
    //Close statement and connection
    mysqli_stmt_close($stmt);
    mysqli_close($connection);
} catch (Exception $e) {
    $response['status'] = "error";
    $response['message'] = "Error: " . $e->getMessage();
}

function runSQL($connection, $sqlFile) {
    $sql = file_get_contents($sqlFile);
    if(!$sql) {
        $response['status'] = "error";
        $response['message'] = "Error reading file $sqlFile";
    }

    if($response['status'] != "error") {
        //Parse statements using ; delimitter
        $queries = explode(';', $sql);
        foreach($queries as $query) {
            $query = trim($query);
            if(!empty($query)) {
                mysqli_query($connection, $query);
            }
        }
    }
}
echo json_encode($response);
?>
