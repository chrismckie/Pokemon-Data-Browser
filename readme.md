# Data Browser
By Chris McKie for CSCI 130 Web Programming

This is a simple CRUD application allowing users to create, read, update, and delete Pokemon records through an HTML form, with data stored in a MySQL database.

This project was made using JavaScript, PHP, AJAX, MySQL, and HTML/CSS


### Verify MySQL login credentials 
- The MySQL credentials used in this database stored in the following variables in 'database/init_db.php' 
    $dbServer = "localhost";
    $dbUser = "root";
    $dbPassword = "";

- If your database requires different login credentials, change the change the values to match your login information BOTH files:
    - 'database/init_db.php'    //Folder for initializing database
    - 'mysql/database.php'      //Folder for running database within data browser

To initialize the databse:
- The files in the database folder are set up to initialize and populate the database when index.html for the first time.
- However, the data browser will attempt to load the database right away, causing an error loading data browser content.
- This is expected, check the console and it will say "Database created and populated. Refresh the page" 
- Refresh the page and everything will work as intended.