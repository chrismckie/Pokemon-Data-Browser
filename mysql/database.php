<?php
    include("./queries.php");

    //Connect to database
    $dbServer = "localhost";
    $dbUser = "root";
    $dbPassword = "";
    $dbName = "dataBrowser";
    
    $connection = mysqli_connect($dbServer, $dbUser, $dbPassword, $dbName);    
    if (!$connection) {
        die("Error: Could not connect to the database. " . mysqli_connect_error());
    }
?>